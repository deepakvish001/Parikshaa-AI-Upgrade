import java.io.*;
import java.util.*;

public class Main {
    // w has k marks, c has n card numbers. Return {score, teams}.
    static long[] bestTeams(int n, int k, int[] w, int[] c) {
        int size = 1 << k;
        int[] have = new int[size], value = new int[size];
        for (int x : c) have[x]++;
        for (int j = 0; j < k; j++) {
            int b = 1 << j;
            for (int s = 0; s < size; s += 2 * b) {  // viz: merge
                for (int i = s; i < s + b; i++) have[i] += have[i + b];
            }
            for (int i = 0; i < b; i++) value[i + b] = value[i] + w[j];
        }
        long best = 0, many = 0;
        for (int m = 0; m < size; m++) {
            if (have[m] < 2) continue;
            if (value[m] > best) {
                best = value[m];
                many = 0;
            }
            if (value[m] == best) many += (long) have[m] * (have[m] - 1) / 2;
        }
        return new long[] {best, many};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] w = new int[k], c = new int[n];
        for (int i = 0; i < k; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        long[] r = bestTeams(n, k, w, c);
        System.out.println(r[0] + " " + r[1]);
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
