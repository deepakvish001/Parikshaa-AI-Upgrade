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
    static int strongestMix(int n, int k, int[] u, int[] v, int[] c) {
        graph(n, u, v);
        int best = 0;
        int[] mix = new int[n + 1], used = new int[n + 1], todo = new int[n + 1];
        int[] zero = new int[16 * n + 32], one = new int[16 * n + 32], low = new int[16 * n + 32];
        int left = 0, size = 1;
        todo[left++] = 1;
        while (left > 0) {
            int centre = centreOf(todo[--left]);
            gone[centre] = true;
            mix[centre] = used[centre] = 0;
            Arrays.fill(zero, 0, size, 0);
            Arrays.fill(one, 0, size, 0);
            size = 1;
            for (int bit = 15, node = 0; bit >= 0; bit--) {
                zero[node] = size;
                node = size;
                low[size++] = 0;
            }
            for (int q = head[centre]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                walk(b, centre);
                for (int j = 0; j < total; j++) {
                    int x = part[j];
                    int value = mix[x] = mix[up[x]] ^ c[pe[x]];
                    int room = k - (used[x] = used[up[x]] + 1);
                    if (room < 0) continue;
                    int node = 0, got = 0;
                    for (int bit = 15; bit >= 0; bit--) {
                        boolean set = (value >> bit & 1) == 1;
                        int want = set ? zero[node] : one[node];
                        if (want > 0 && low[want] <= room) {
                            node = want;
                            got |= 1 << bit;
                        } else {
                            node = set ? one[node] : zero[node];
                        }
                    }
                    best = Math.max(best, got);
                }
                for (int j = 0; j < total; j++) {
                    int x = part[j], value = mix[x], longness = used[x];
                    if (longness > k) continue;
                    int node = 0;
                    for (int bit = 15; bit >= 0; bit--) {
                        int[] side = (value >> bit & 1) == 1 ? one : zero;
                        int child = side[node];
                        if (child == 0) {
                            child = side[node] = size;
                            low[size++] = longness;
                        } else {
                            low[child] = Math.min(low[child], longness);
                        }
                        node = child;
                    }
                }
                todo[left++] = b;
            }
            int found = best;  // viz: centre
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], c = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(strongestMix(n, k, u, v, c));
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
