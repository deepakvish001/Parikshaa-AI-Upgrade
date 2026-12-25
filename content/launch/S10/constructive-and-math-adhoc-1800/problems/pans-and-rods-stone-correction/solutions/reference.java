import java.io.*;
import java.util.*;

public class Main {
    // Rod j joins u[j] and v[j]. Pans are 1..n, d[0] belongs to pan 1.
    // Return {work, x1, ..., xn}, or {-1}.
    static long[] fixPans(int n, int[] d, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[2 * n], edge = new int[2 * n];
        int[] degree = new int[n + 1];
        Arrays.fill(head, -1);
        for (int j = 0; j < n; j++) {
            int[] ends = {u[j], v[j]};
            for (int k = 0; k < 2; k++) {
                int e = 2 * j + k, p = ends[k];
                edge[e] = j;
                next[e] = head[p];
                head[p] = e;
                degree[p]++;
            }
        }
        long[] need = new long[n + 1], x = new long[n + 1];
        boolean[] used = new boolean[n];
        int[] stack = new int[n + 1];
        int top = 0;
        for (int i = 1; i <= n; i++) {
            need[i] = d[i - 1];
            if (degree[i] == 1) stack[top++] = i;
        }
        while (top > 0) {
            int pan = stack[--top];
            for (int e = head[pan]; e >= 0; e = next[e]) {
                int j = edge[e];
                if (used[j]) continue;
                used[j] = true;
                int other = u[j] + v[j] - pan;
                x[j + 1] = need[pan];  // viz: leaf
                need[other] -= need[pan];
                degree[pan] = 0;
                if (--degree[other] == 1) stack[top++] = other;
            }
        }
        int pan = 1;
        while (degree[pan] < 2) pan++;
        int[] cycle = new int[n], order = new int[n];
        int size = 0;
        while (pan != 0) {
            int nxt = 0;
            for (int e = head[pan]; e >= 0; e = next[e]) {
                int j = edge[e];
                if (used[j]) continue;
                used[j] = true;
                cycle[size] = pan;
                order[size++] = j;
                nxt = u[j] + v[j] - pan;
                break;
            }
            pan = nxt;
        }
        long[] base = new long[size];
        for (int i = 1; i < size; i++) base[i] = need[cycle[i]] - base[i - 1];
        long t;
        if (size % 2 == 1) {
            long twice = need[cycle[0]] - base[size - 1];
            if (twice % 2 != 0) return new long[] {-1};
            t = twice / 2;
        } else {
            if (base[size - 1] != need[cycle[0]]) return new long[] {-1};
            long[] wish = new long[size];
            for (int i = 0; i < size; i++) wish[i] = i % 2 == 0 ? -base[i] : base[i];
            Arrays.sort(wish);
            t = wish[size / 2];
        }
        for (int i = 0; i < size; i++) x[order[i] + 1] = i % 2 == 0 ? base[i] + t : base[i] - t;  // viz: ring
        long work = 0;
        for (int j = 1; j <= n; j++) work += Math.abs(x[j]);
        x[0] = work;
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], u = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int j = 0; j < n; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long value : fixPans(n, d, u, v)) out.append(value).append(' ');
        System.out.println(out.toString().trim());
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
