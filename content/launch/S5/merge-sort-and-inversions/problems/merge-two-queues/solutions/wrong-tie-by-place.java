import java.io.*;
import java.util.*;

public class Main {
    static String[] mergeQueues(int[] a, int[] b) {
        int n = a.length, m = b.length;
        int i = 0, j = 0, k = 0;
        String[] res = new String[n + m];
        while (i < n && j < m) {
            // Bug: on equal heights it lets the student with the smaller place (i < j) go first,
            // instead of always queue A. A3 and B1 of the same height come out as B1, A3.
            boolean takeA = a[i] < b[j] || (a[i] == b[j] && i <= j);
            if (takeA) { res[k++] = "A" + (i + 1); i++; }
            else { res[k++] = "B" + (j + 1); j++; }
        }
        while (i < n) { res[k++] = "A" + (i + 1); i++; }
        while (j < m) { res[k++] = "B" + (j + 1); j++; }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        String[] res = mergeQueues(a, b);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < res.length; k++) {
            if (k > 0) out.append(' ');
            out.append(res[k]);
        }
        out.append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
