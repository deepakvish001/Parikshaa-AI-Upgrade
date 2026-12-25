import java.io.*;
import java.util.*;

public class Main {
    // teams[j] = {l, r, v}. Return the longest run of safe slots.
    static int longestCovered(int n, long need, int[][] teams) {
        long[] change = new long[n + 2];
        for (int[] t : teams) {
            change[t[0]] += t[2];
            change[t[1] + 1] -= t[2];
        }
        long now = 0;
        int run = 0, best = 0;
        for (int slot = 1; slot <= n; slot++) {
            now += change[slot];
            run = now >= need ? run + 1 : 0;  // viz: slot
            best = Math.max(best, run);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long need = in.nextLong();
        int[][] teams = new int[q][3];
        for (int[] t : teams) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
            t[2] = in.nextInt();
        }
        System.out.println(longestCovered(n, need, teams));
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
