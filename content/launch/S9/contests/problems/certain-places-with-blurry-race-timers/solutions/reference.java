import java.io.*;
import java.util.*;

public class Main {
    static int certainPlaces(int n, int[] t, int[] e) {
        int[][] ranges = new int[n][];
        for (int i = 0; i < n; i++) ranges[i] = new int[] {t[i] - e[i], t[i] + e[i]};
        Arrays.sort(ranges, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int total = 0;
        int reach = -1000000000;
        for (int i = 0; i < n; i++) {
            int left = ranges[i][0], right = ranges[i][1];
            if (reach < left && (i + 1 == n || ranges[i + 1][0] > right)) total++;
            reach = Math.max(reach, right);  // viz: seg
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        int[] e = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        System.out.println(certainPlaces(n, t, e));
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
