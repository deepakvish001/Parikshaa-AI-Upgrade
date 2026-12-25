import java.io.*;
import java.util.*;

public class Main {
    static int[] child = new int[4800200];
    static int[] cnt = new int[2400100];
    static int used = 3; // node 1 is the red root, node 2 is the green root
    static long total = 0;

    static void add(int node, int value) {
        cnt[node]++;
        for (int b = 29; b >= 0; b--) {
            int slot = 2 * node + ((value >> b) & 1);
            if (child[slot] == 0) child[slot] = used++;
            node = child[slot];
            cnt[node]++;
        }
    }

    static int match(int u, int v, int b, int glow) {
        if (cnt[u] == 0 || cnt[v] == 0) return 0;
        int made = 0;
        if (b < 0) {
            made = Math.min(cnt[u], cnt[v]);
            total += (long) made * glow;  // viz: pair
        } else {
            int high = glow | (1 << b);
            made += match(child[2 * u], child[2 * v + 1], b - 1, high);
            made += match(child[2 * u + 1], child[2 * v], b - 1, high);
            made += match(child[2 * u], child[2 * v], b - 1, glow);
            made += match(child[2 * u + 1], child[2 * v + 1], b - 1, glow);
        }
        cnt[u] -= made;
        cnt[v] -= made;
        return made;
    }

    static long pairTotal(int n, int[] red, int[] green) {
        for (int x : red) add(1, x);  // viz: red
        for (int x : green) add(2, x);  // viz: green
        match(1, 2, 29, 0);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] red = new int[n];
        int[] green = new int[n];
        for (int i = 0; i < n; i++) red[i] = in.nextInt();
        for (int i = 0; i < n; i++) green[i] = in.nextInt();
        System.out.println(pairTotal(n, red, green));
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
