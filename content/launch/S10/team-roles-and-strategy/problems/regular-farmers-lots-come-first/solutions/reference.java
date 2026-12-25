import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i], r[i]: minutes, cut-off and regular flag of lot i+1. Return the count, or -1.
    static int mostSold(int[] d, int[] c, int[] r) {
        int n = d.length;
        int[][] lots = new int[n][];
        for (int i = 0; i < n; i++) lots[i] = new int[] {c[i], d[i], r[i]};
        Arrays.sort(lots, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> optional = new PriorityQueue<>(Collections.reverseOrder());
        long total = 0;
        int kept = 0;
        for (int[] lot : lots) {
            total += lot[1];
            kept++;
            if (lot[2] == 0) optional.add(lot[1]);
            while (total > lot[0]) {  // viz: check
                if (optional.isEmpty()) return -1;
                total -= optional.poll();
                kept--;
            }
        }
        return kept;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], c = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        System.out.println(mostSold(d, c, r));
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
