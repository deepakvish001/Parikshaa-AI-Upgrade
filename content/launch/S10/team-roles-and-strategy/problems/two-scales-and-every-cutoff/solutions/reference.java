import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i]: minutes and cut-off of lot i+1. Return the earliest finish of all lots, or -1.
    static int finishBoth(int[] d, int[] c) {
        int n = d.length, sum = 0;
        int[][] lots = new int[n][];
        for (int i = 0; i < n; i++) {
            lots[i] = new int[] {c[i], d[i]};
            sum += d[i];
        }
        Arrays.sort(lots, (a, b) -> Integer.compare(a[0], b[0]));
        boolean[] can = new boolean[sum + 1];
        can[0] = true;
        int total = 0;
        for (int[] lot : lots) {
            int cut = lot[0], need = lot[1];
            total += need;
            for (int x = total; x >= 0; x--) {
                boolean first = x >= need && x <= cut && can[x - need];  // viz: first
                boolean second = total - x <= cut && can[x];  // viz: second
                can[x] = first || second;
            }
        }
        for (int big = (total + 1) / 2; big <= total; big++)
            if (can[big] || can[total - big]) return big;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(finishBoth(d, c));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
