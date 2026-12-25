import java.io.*;
import java.util.*;

public class Main {
    static int[][] near, after;
    static int[] mate, owner, layer, ptr, order, low, comp, stack, members;
    static long[][] reach;
    static int clock, top, groups, words;
    static long total;

    static boolean climb(int u) {
        for (; ptr[u] < near[u].length; ptr[u]++) {
            int v = near[u][ptr[u]], z = owner[v];
            if (z < 0 || (layer[z] == layer[u] + 1 && climb(z))) {
                mate[u] = v;
                owner[v] = u;
                return true;
            }
        }
        layer[u] = -1;
        return false;
    }

    static void walk(int u) {
        order[u] = low[u] = ++clock;  // viz: visit
        stack[top++] = u;
        for (int v : after[u]) {
            if (order[v] == 0) {
                walk(v);
                low[u] = Math.min(low[u], low[v]);
            } else if (comp[v] < 0) {
                low[u] = Math.min(low[u], order[v]);
            }
        }
        if (low[u] != order[u]) return;
        int name = groups++, size = 0;
        long[] bits = new long[words];
        while (true) {
            int x = stack[--top];
            comp[x] = name;
            members[size++] = x;
            bits[x >> 6] |= 1L << x;
            if (x == u) break;
        }
        for (int i = 0; i < size; i++)
            for (int v : after[members[i]])
                if (comp[v] != name)
                    for (int j = 0; j < words; j++) bits[j] |= reach[comp[v]][j];
        reach[name] = bits;
        long reached = 0;
        for (long b : bits) reached += Long.bitCount(b);
        total += size * reached;  // viz: group
    }

    static long solve(int h, int w, String[] floor) {
        int[] id = new int[h * w];
        Arrays.fill(id, -1);
        int darks = 0, lights = 0;
        for (int r = 0; r < h; r++)
            for (int c = 0; c < w; c++)
                if (floor[r].charAt(c) == '.') id[r * w + c] = (r + c) % 2 == 0 ? darks++ : lights++;
        if (darks != lights) return -1;
        int n = darks;
        near = new int[n][];
        after = new int[n][];
        int[][] steps = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        int[] found = new int[4];
        for (int r = 0; r < h; r++)
            for (int c = 0; c < w; c++) {
                if (floor[r].charAt(c) != '.' || (r + c) % 2 != 0) continue;
                int count = 0;
                for (int[] s : steps) {
                    int x = r + s[0], y = c + s[1];
                    if (x >= 0 && x < h && y >= 0 && y < w && id[x * w + y] >= 0) found[count++] = id[x * w + y];
                }
                near[id[r * w + c]] = Arrays.copyOf(found, count);
            }
        mate = new int[n];
        owner = new int[n];
        layer = new int[n];
        ptr = new int[n];
        Arrays.fill(mate, -1);
        Arrays.fill(owner, -1);
        int[] queue = new int[n];
        int matched = 0;
        while (true) {
            int tail = 0;
            Arrays.fill(layer, -1);
            for (int u = 0; u < n; u++)
                if (mate[u] < 0) {
                    layer[u] = 0;
                    queue[tail++] = u;
                }
            for (int i = 0; i < tail; i++)
                for (int v : near[queue[i]]) {
                    int z = owner[v];
                    if (z >= 0 && layer[z] < 0) {
                        layer[z] = layer[queue[i]] + 1;
                        queue[tail++] = z;
                    }
                }
            Arrays.fill(ptr, 0);
            int gained = 0;
            for (int u = 0; u < n; u++)
                if (mate[u] < 0 && climb(u)) gained++;
            if (gained == 0) break;
            matched += gained;
        }
        if (matched < n) return -1;
        for (int u = 0; u < n; u++) {
            int count = 0;
            for (int v : near[u])
                if (owner[v] != u) found[count++] = owner[v];
            after[u] = Arrays.copyOf(found, count);  // viz: link
        }
        order = new int[n];
        low = new int[n];
        comp = new int[n];
        stack = new int[n];
        members = new int[n];
        Arrays.fill(comp, -1);
        words = (n + 63) / 64;
        reach = new long[n][];
        for (int u = 0; u < n; u++)
            if (order[u] == 0) walk(u);
        return total;
    }
    // floor: h strings of '.' and '#'. Return the number of pairs, or -1.
    static long goodSpots(int h, int w, String[] floor) {
        long[] answer = new long[1];
        Thread worker = new Thread(null, () -> answer[0] = solve(h, w, floor), "deep", 1L << 27);
        worker.start();
        try {
            worker.join();
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }
        return answer[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt();
        String[] floor = new String[h];
        for (int r = 0; r < h; r++) floor[r] = in.next();
        System.out.println(goodSpots(h, w, floor));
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
