import java.io.*;
import java.util.*;

public class Main {
    static int[] tree;
    static int size;

    static void put(int i, int value) {
        int x = size + i;
        tree[x] = value;
        for (x /= 2; x > 0; x /= 2) tree[x] = Math.max(tree[2 * x], tree[2 * x + 1]);
    }

    // d[i] is the count for pole i+1. Return the bundles {u, v, t}, or null.
    static List<int[]> hangStrings(int n, int[] d) {
        long total = 0, biggest = 0;
        for (int x : d) {
            total += x;
            biggest = Math.max(biggest, x);
        }
        if (total % 2 != 0 || 2 * biggest > total) return null;
        long half = total / 2;
        size = 1;
        while (size < n) size *= 2;
        tree = new int[2 * size];
        for (int i = 0; i < n; i++) tree[size + i] = d[i];
        for (int x = size - 1; x > 0; x--) tree[x] = Math.max(tree[2 * x], tree[2 * x + 1]);
        int[] need = d.clone();
        int[] ring = new int[n];
        int top = 0;
        for (int i = n - 1; i >= 0; i--)
            if (d[i] > 0) ring[top++] = i;
        List<int[]> out = new ArrayList<>();
        while (top > 0 && tree[1] < half) {
            int u = ring[--top];
            int v = ring[--top];
            put(u, 0);
            put(v, 0);
            int t = (int) Math.min(Math.min(need[u], need[v]), half - tree[1]);
            out.add(new int[] {u + 1, v + 1, t});  // viz: pair
            half -= t;
            for (int i : new int[] {v, u}) {
                need[i] -= t;
                put(i, need[i]);
                if (need[i] > 0) ring[top++] = i;
            }
        }
        if (top > 0) {
            int big = 1;
            while (big < size) big = tree[2 * big] == tree[1] ? 2 * big : 2 * big + 1;
            big -= size;
            while (top > 0) {
                int i = ring[--top];
                if (i != big) out.add(new int[] {big + 1, i + 1, need[i]});  // viz: star
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        List<int[]> out = hangStrings(n, d);
        if (out == null) {
            System.out.println("NO");
            return;
        }
        StringBuilder sb = new StringBuilder("YES\n");
        sb.append(out.size()).append('\n');
        for (int[] b : out) sb.append(b[0]).append(' ').append(b[1]).append(' ').append(b[2]).append('\n');
        System.out.print(sb);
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
