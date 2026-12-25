import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to;
    static int edges = 0;
    static long[] cuts;

    static void add(int u, int v) {
        to[edges] = v;
        nxt[edges] = head[u];
        head[u] = edges++;
    }

    static boolean possible(long limit) {
        int size = 2 * cuts.length, clock = 0, parts = 0, sp = 0, wp = 0;
        int[] seen = new int[size], low = new int[size], part = new int[size], edge = new int[size], stack = new int[size], work = new int[size];
        boolean[] extra = new boolean[size];
        for (int k = 0; k < cuts.length; k++) if (cuts[k] % 10000000L > limit) extra[2 * k] = true;
        for (int root = 0; root < size; root++) {
            if (seen[root] > 0) continue;
            seen[root] = low[root] = ++clock;
            edge[root] = head[root];
            stack[sp++] = root;
            work[wp++] = root;
            while (wp > 0) {
                int node = work[wp - 1], go = -1;
                if (extra[node]) {
                    extra[node] = false;
                    go = node + 1;
                } else if (edge[node] >= 0) {
                    go = to[edge[node]];
                    edge[node] = nxt[edge[node]];
                }
                if (go >= 0) {
                    if (seen[go] == 0) {
                        seen[go] = low[go] = ++clock;
                        edge[go] = head[go];
                        stack[sp++] = go;
                        work[wp++] = go;
                    } else if (part[go] == 0 && seen[go] < low[node]) low[node] = seen[go];
                    continue;
                }
                wp--;
                if (wp > 0 && low[node] < low[work[wp - 1]]) low[work[wp - 1]] = low[node];
                if (low[node] == seen[node]) {
                    parts++;
                    while (true) {
                        int x = stack[--sp];
                        part[x] = parts;
                        if (x == node) break;
                    }
                }
            }
        }
        for (int k = 0; k < size; k += 2) if (part[k] == part[k + 1]) return false;
        return true;
    }

    static int index(int who, int cut) {
        return Arrays.binarySearch(cuts, who * 10000000L + cut);
    }

    static int latestStart(int n, int[] a, String[] s, int[] p, int[] b, String[] t, int[] q) {
        int m = a.length, count = 0;
        long[] all = new long[2 * m];
        for (int i = 0; i < m; i++) {
            int c = s[i].equals(">=") ? p[i] : p[i] + 1, d = t[i].equals(">=") ? q[i] : q[i] + 1;
            if (c > 0) all[count++] = a[i] * 10000000L + c;
            if (d > 0) all[count++] = b[i] * 10000000L + d;
        }
        Arrays.sort(all, 0, count);
        int size = 0;
        for (int i = 0; i < count; i++) if (size == 0 || all[size - 1] != all[i]) all[size++] = all[i];
        cuts = Arrays.copyOf(all, size);
        head = new int[2 * size];
        Arrays.fill(head, -1);
        nxt = new int[2 * m + 2 * size];
        to = new int[2 * m + 2 * size];
        for (int i = 0; i < m; i++) {
            boolean up = s[i].equals(">="), vp = t[i].equals(">=");
            if ((up && p[i] == 0) || (vp && q[i] == 0)) continue;
            int u = up ? 2 * index(a[i], p[i]) : 2 * index(a[i], p[i] + 1) + 1;
            int v = vp ? 2 * index(b[i], q[i]) : 2 * index(b[i], q[i] + 1) + 1;  // viz: note
            add(u ^ 1, v);
            add(v ^ 1, u);
        }
        for (int k = 0; k + 1 < size; k++)
            if (cuts[k] / 10000000L == cuts[k + 1] / 10000000L) {
                add(2 * k + 2, 2 * k);
                add(2 * k + 1, 2 * k + 3);
            }
        int[] limits = new int[size + 1];
        for (int k = 0; k < size; k++) limits[k + 1] = (int) (cuts[k] % 10000000L);
        Arrays.sort(limits);
        if (!possible(limits[size])) return -1;
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (possible(limits[mid])) high = mid;
            else low = mid + 1;
        }
        return limits[low];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], p = new int[m], b = new int[m], q = new int[m];
        String[] s = new String[m], t = new String[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            s[i] = in.next();
            p[i] = in.nextInt();
            b[i] = in.nextInt();
            t[i] = in.next();
            q[i] = in.nextInt();
        }
        System.out.println(latestStart(n, a, s, p, b, t, q));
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
