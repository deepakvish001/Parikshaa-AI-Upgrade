import java.io.*;
import java.util.*;

public class Main {
    static int gcdOf(int a, int b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    // Return the number of pairs that share at least one day.
    static long clashingPairs(int n, int[] period, int[] start) {
        int P = 500;
        long[][] count = new long[P + 1][];
        for (int i = 0; i < n; i++) {
            if (count[period[i]] == null) count[period[i]] = new long[period[i]];
            count[period[i]][start[i]]++;
        }
        long[][][] by = new long[P + 1][P + 1][];
        int[] used = new int[P];
        int size = 0;
        long total = 0;
        for (int p = 1; p <= P; p++) {
            if (count[p] == null) continue;
            used[size++] = p;
            for (long c : count[p]) total += c * (c - 1) / 2;  // viz: same
            for (int g = 1; g <= p; g++) {
                if (p % g != 0) continue;
                by[p][g] = new long[g];
                for (int s = 0; s < p; s++) by[p][g][s % g] += count[p][s];
            }
        }
        for (int i = 0; i < size; i++) {
            for (int j = i + 1; j < size; j++) {
                int p = used[i], q = used[j], g = gcdOf(p, q);
                for (int r = 0; r < g; r++) total += by[p][g][r] * by[q][g][r];  // viz: cross
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] period = new int[n];
        int[] start = new int[n];
        for (int i = 0; i < n; i++) {
            period[i] = in.nextInt();
            start[i] = in.nextInt();
        }
        long answer = clashingPairs(n, period, start);  // viz: done
        System.out.println(answer);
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
