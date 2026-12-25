import java.io.*;
import java.util.*;

public class Main {
    static int[] firstMissing(int[] a, int k) {
        int n = a.length;
        for (int i = 0; i < n; i++) {
            while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
                int j = a[i] - 1, t = a[j];
                a[j] = a[i];
                a[i] = t;  // viz: swap
            }
        }
        int[] out = new int[k];
        int size = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] != i + 1 && size < k) out[size++] = i + 1;  // viz: place
        }
        boolean[] large = new boolean[k + 1];
        for (int v : a) {
            if (v > n && v <= n + k) large[v - n] = true;
        }
        for (int step = 1; size < k; step++) {
            if (!large[step]) out[size++] = n + step;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] entries = new int[n];
        for (int i = 0; i < n; i++) entries[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int v : firstMissing(entries, k)) text.append(v).append(' ');
        System.out.println(text.toString().trim());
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
