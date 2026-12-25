import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1000000;
    static int[] left = new int[SIZE], right = new int[SIZE], cnt = new int[SIZE], vals;
    static long[] tot = new long[SIZE];
    static int used = 1, got;
    static long mass;
    static int add(int old, int lo, int hi, int k, int x) {
        int node = used++;
        left[node] = left[old];
        right[node] = right[old];
        cnt[node] = cnt[old] + 1;
        tot[node] = tot[old] + x;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (k <= mid) left[node] = add(left[old], lo, mid, k, x);
            else right[node] = add(right[old], mid + 1, hi, k, x);
        }
        return node;
    }
    static void walk(int u, int v, int lo, int hi) {
        int c = cnt[v] - cnt[u];
        if (c == 0 || vals[lo] > mass) return;
        if (vals[hi] <= mass) {
            mass += tot[v] - tot[u];
            got += c;  // viz: block
            return;
        }
        int mid = (lo + hi) / 2;
        walk(left[u], left[v], lo, mid);
        walk(right[u], right[v], mid + 1, hi);
    }
    // missions[j] = {l, r, m}. Return {mass, caught} for every mission.
    static long[][] probeRuns(int[] a, int[][] missions) {
        int[] s = a.clone();
        Arrays.sort(s);
        int m = 0;
        for (int i = 0; i < s.length; i++)
            if (m == 0 || s[m - 1] != s[i]) s[m++] = s[i];
        vals = Arrays.copyOf(s, m);
        int[] roots = new int[a.length + 1];
        for (int i = 0; i < a.length; i++)
            roots[i + 1] = add(roots[i], 0, m - 1, Arrays.binarySearch(vals, a[i]), a[i]);
        long[][] out = new long[missions.length][2];
        for (int j = 0; j < missions.length; j++) {
            mass = missions[j][2];
            got = 0;
            walk(roots[missions[j][0] - 1], roots[missions[j][1]], 0, m - 1);
            out[j][0] = mass;
            out[j][1] = got;  // viz: done
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] missions = new int[q][3];
        for (int[] s : missions) for (int k = 0; k < 3; k++) s[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long[] p : probeRuns(a, missions)) sb.append(p[0]).append(' ').append(p[1]).append('\n');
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
