import java.io.*;
import java.util.*;

// Mistake: on a mismatch it moves both pointers, as if the two sheets were lined up lap by lap.
// The larger number may still have a partner further on the other sheet, and it is skipped.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        int i = 0, j = 0, k = 0;
        int[] common = new int[Math.min(n, m)];
        while (i < n && j < m) {
            if (a[i] == b[j]) common[k++] = a[i];
            i++;
            j++;
        }
        StringBuilder out = new StringBuilder();
        out.append(k);
        for (int t = 0; t < k; t++) out.append(' ').append(common[t]);
        out.append('\n');
        System.out.print(out);
    }
}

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
