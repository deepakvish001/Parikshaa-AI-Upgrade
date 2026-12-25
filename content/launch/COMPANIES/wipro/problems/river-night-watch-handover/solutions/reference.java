import java.io.*;
import java.util.*;

public class Main {
    // Villager i can come at s[i] and stays until e[i]. Return the count, or -1.
    static int fewestWatchers(int n, int L, int h, int[] s, int[] e) {
        int[][] shifts = new int[n][];
        for (int i = 0; i < n; i++) shifts[i] = new int[] {s[i], e[i]};
        Arrays.sort(shifts, (a, b) -> Integer.compare(a[0], b[0]));
        int at = 0, end = 0, best = 0, count = 0;
        while (end < L) {
            int limit = count > 0 ? end - h : 0;
            while (at < n && shifts[at][0] <= limit) {
                best = Math.max(best, shifts[at][1]);  // viz: look
                at++;
            }
            if (best <= end) return -1;
            end = best;
            count++;  // viz: pick
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int h = in.nextInt();
        int[] s = new int[n];
        int[] e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        System.out.println(fewestWatchers(n, L, h, s, e));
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
