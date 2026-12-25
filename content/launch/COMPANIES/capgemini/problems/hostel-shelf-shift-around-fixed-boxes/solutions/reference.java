import java.io.*;
import java.util.*;

public class Main {
    static void rotateFree(int[] a, String bolted, long k) {
        int[] freeAt = new int[a.length];
        int m = 0;
        for (int i = 0; i < a.length; i++)
            if (bolted.charAt(i) == '.') freeAt[m++] = i;
        if (m == 0) return;
        int[] values = new int[m];
        for (int i = 0; i < m; i++) values[i] = a[freeAt[i]];
        int shift = (int) (k % m);
        for (int i = 0; i < m; i++) {
            a[freeAt[(i + shift) % m]] = values[i];  // viz: move
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        String bolted = in.next();
        rotateFree(a, bolted, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(a[i]).append(i + 1 < n ? " " : "\n");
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
