import java.io.*;
import java.util.*;

public class Main {
    // bell has '0' or '1' for spot i + 1; path i goes from from[i] to to[i]. Return a string of W, L, D.
    static String judgeSpots(int n, String bell, int[] from, int[] to) {
        int m = from.length;
        int[] head = new int[n], next = new int[m], left = new int[n], order = new int[n];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = from[i] - 1, v = to[i] - 1;
            next[i] = head[v];
            head[v] = i;
            left[u]++;
        }
        char[] res = new char[n];
        int size = 0;
        for (int u = 0; u < n; u++) {
            res[u] = 'D';
            if (left[u] == 0) { res[u] = 'L'; order[size++] = u; }
        }
        for (int i = 0; i < size; i++) {
            int v = order[i];
            boolean good = (res[v] == 'W') == (bell.charAt(v) == '1');
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = from[e] - 1;
                left[u]--;  // viz: path
                if (res[u] == 'D' && (good || left[u] == 0)) {
                    res[u] = good ? 'W' : 'L';
                    order[size++] = u;
                }
            }
        }
        return new String(res);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String bell = in.next();
        int[] from = new int[m], to = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(judgeSpots(n, bell, from, to));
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
