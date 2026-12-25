import java.io.*;
import java.util.*;

public class Main {
    // rack has size m + n; change it in place.
    static void mergeBundles(int[] rack, int m, int[] bundle, int n) {
        int i = m - 1, j = n - 1, slot = m + n - 1;
        while (j >= 0) {
            if (i >= 0 && rack[i] > bundle[j]) rack[slot] = rack[i--];
            else rack[slot] = bundle[j--];
            slot--;  // viz: place
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int n = in.nextInt();
        int[] rack = new int[m + n];
        int[] bundle = new int[n];
        for (int i = 0; i < m; i++) rack[i] = in.nextInt();
        for (int i = 0; i < n; i++) bundle[i] = in.nextInt();
        mergeBundles(rack, m, bundle, n);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < m + n; i++) out.append(rack[i]).append(i + 1 < m + n ? " " : "\n");
        System.out.print(out);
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
