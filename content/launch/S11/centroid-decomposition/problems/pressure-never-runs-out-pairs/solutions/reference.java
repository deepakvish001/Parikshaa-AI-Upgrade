import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to, up, pe, part, size;
    static boolean[] gone;
    static int total;

    static void graph(int n, int[] u, int[] v) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * n];
        to = new int[2 * n];
        up = new int[n + 1];
        pe = new int[n + 1];
        part = new int[n + 1];
        size = new int[n + 1];
        gone = new boolean[n + 1];
        for (int e = 0; e < n - 1; e++) {
            to[2 * e] = v[e];
            nxt[2 * e] = head[u[e]];
            head[u[e]] = 2 * e;
            to[2 * e + 1] = u[e];
            nxt[2 * e + 1] = head[v[e]];
            head[v[e]] = 2 * e + 1;
        }
    }

    static void walk(int root, int parent) {
        up[root] = parent;
        part[0] = root;
        total = 1;
        for (int i = 0; i < total; i++) {
            int x = part[i];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != up[x] && !gone[y]) {
                    up[y] = x;
                    pe[y] = k >> 1;
                    part[total++] = y;
                }
            }
        }
    }

    static int centreOf(int start) {
        walk(start, 0);
        for (int i = 0; i < total; i++) size[part[i]] = 1;
        for (int i = total - 1; i >= 0; i--) {
            int x = part[i];
            if (2 * size[x] >= total) return x;
            size[up[x]] += size[x];
        }
        return start;
    }
    static long matches(int[] have, int haves, int[] want, int wants) {
        Arrays.sort(want, 0, wants);
        long found = 0;
        for (int i = 0; i < haves; i++) {
            int lo = 0, hi = wants;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (want[mid] <= have[i]) lo = mid + 1;
                else hi = mid;
            }
            found += lo;
        }
        return found;
    }

    static long countPairs(int n, int s, int[] u, int[] v, int[] w) {
        graph(n, u, v);
        long ans = 0;
        int[] sum = new int[n + 1], inward = new int[n + 1], outward = new int[n + 1], todo = new int[n + 1];
        int[] have = new int[n + 1], want = new int[n + 1], arrive = new int[n + 1], need = new int[n + 1];
        int left = 0;
        todo[left++] = 1;
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            sum[c] = inward[c] = outward[c] = 0;
            have[0] = s;
            want[0] = 0;
            int haves = 1, wants = 1;
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                walk(b, c);
                int in = 0, out = 0;
                for (int j = 0; j < total; j++) {
                    int x = part[j], p = up[x], step = w[pe[x]];
                    sum[x] = sum[p] + step;
                    inward[x] = Math.min(0, step + inward[p]);
                    outward[x] = Math.min(outward[p], sum[x]);
                    if (s + inward[x] >= 0) arrive[in++] = s + sum[x];
                    need[out++] = -outward[x];
                }
                for (int j = 0; j < in; j++) have[haves++] = arrive[j];
                for (int j = 0; j < out; j++) want[wants++] = need[j];
                ans -= matches(arrive, in, need, out);
                todo[left++] = b;
            }
            ans += matches(have, haves, want, wants) - 1;  // viz: centre
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(countPairs(n, s, u, v, w));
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
