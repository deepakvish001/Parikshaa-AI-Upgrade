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
    static long[] fillingCosts(int n, int[] u, int[] v, int[] type, int[] x) {
        graph(n, u, v);
        int deep = 18;
        int[][] whole = new int[deep][n + 1], branch = new int[deep][n + 1], dist = new int[deep][n + 1];
        int[] levels = new int[n + 1], far = new int[n + 1], todo = new int[n + 1];
        long[] cnt = new long[2 * n + 1], one = new long[2 * n + 1], two = new long[2 * n + 1];
        int groups = 0, left = 0;
        todo[left++] = 1;
        while (left > 0) {
            int c = centreOf(todo[--left]);
            gone[c] = true;
            int group = ++groups;
            whole[levels[c]++][c] = group;
            for (int q = head[c]; q >= 0; q = nxt[q]) {
                int b = to[q];
                if (gone[b]) continue;
                pe[b] = q >> 1;
                far[c] = 0;
                groups++;
                walk(b, c);
                for (int j = 0; j < total; j++) {
                    int y = part[j];
                    far[y] = far[up[y]] + 1;
                    whole[levels[y]][y] = group;
                    branch[levels[y]][y] = groups;
                    dist[levels[y]++][y] = far[y];
                }
                todo[left++] = b;
            }
        }
        boolean[] open = new boolean[n + 1];
        long[] answers = new long[type.length];
        int made = 0;
        for (int j = 0; j < type.length; j++) {
            int at = x[j];
            if (type[j] == 1) {
                open[at] = !open[at];
                long sign = open[at] ? 1 : -1;
                for (int k = 0; k < levels[at]; k++) {
                    long d = dist[k][at];
                    for (int g : new int[] {whole[k][at], branch[k][at]}) {
                        cnt[g] += sign;
                        one[g] += sign * d;
                        two[g] += sign * d * d;
                    }
                }
            } else {
                long sum = 0;
                for (int k = 0; k < levels[at]; k++) {
                    int w = whole[k][at], b = branch[k][at];
                    long d = dist[k][at], c0 = cnt[w], c1 = one[w], c2 = two[w];
                    if (b > 0) {
                        c0 -= cnt[b];
                        c1 -= one[b];
                        c2 -= two[b];
                    }
                    sum += c0 * d * d + 2 * d * c1 + c2;
                }
                answers[made++] = sum;  // viz: ask
            }
        }
        return Arrays.copyOf(answers, made);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], type = new int[q], x = new int[q];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int j = 0; j < q; j++) {
            type[j] = in.nextInt();
            x[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long a : fillingCosts(n, u, v, type, x)) text.append(a).append('\n');
        System.out.print(text);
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
