import java.io.*;
import java.util.*;

public class Main {
    // The suffix automaton of all lines, built from the shortest lines to the longest.
    static int states = 1;
    static int[] nxt, link, len; // in nxt, 0 means "no transition"

    static int copyOf(int p, int q, int x) {
        int clone = states++;
        System.arraycopy(nxt, q * 26, nxt, clone * 26, 26);
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        link[q] = clone;
        while (p != -1 && nxt[p * 26 + x] == q) {
            nxt[p * 26 + x] = clone;
            p = link[p];
        }
        return clone;
    }

    // The state whose longest string is the line of state last plus the letter x.
    static int extend(int last, int x) {
        int q = nxt[last * 26 + x];
        if (q != 0) return len[q] == len[last] + 1 ? q : copyOf(last, q, x);
        int cur = states++, p = last;
        len[cur] = len[last] + 1;
        while (p != -1 && nxt[p * 26 + x] == 0) {
            nxt[p * 26 + x] = cur;
            p = link[p];
        }
        if (p != -1) {
            q = nxt[p * 26 + x];
            link[cur] = len[q] == len[p] + 1 ? q : copyOf(p, q, x);
        }
        return cur;
    }

    static int[][] table; // range minimum

    // The longest common ending of the lines at the places a < b.
    static int common(int a, int b) {
        int k = 31 - Integer.numberOfLeadingZeros(b - a);
        return Math.min(table[k][a + 1], table[k][b + 1 - (1 << k)]);
    }

    // parent[v] for v = 2..n, type[v] for v = 1..n. Return the counts of the atoms 1..n.
    static long[] lineVarieties(int n, int[] parent, String type) {
        nxt = new int[(2 * n + 2) * 26];
        link = new int[2 * n + 2];
        len = new int[2 * n + 2];
        link[0] = -1;
        int[] firstKid = new int[n + 1], nextKid = new int[n + 1];
        for (int v = n; v > 1; v--) {
            nextKid[v] = firstKid[parent[v]];
            firstKid[parent[v]] = v;
        }
        int[] state = new int[n + 1], depth = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int i = 0, end = 1; i < n; i++) { // layer by layer
            int v = order[i];
            state[v] = extend(state[parent[v]], type.charAt(v) - 'a');
            depth[v] = depth[parent[v]] + 1;
            for (int w = firstKid[v]; w != 0; w = nextKid[w]) order[end++] = w;
        }
        int[] from = new int[n + 2], byLength = new int[states];
        for (int x = 0; x < states; x++) from[len[x] + 1]++;
        for (int l = 1; l <= n + 1; l++) from[l] += from[l - 1];
        for (int x = 0; x < states; x++) byLength[from[len[x]]++] = x;
        int[] weight = new int[states], place = new int[states], free = new int[states], low = new int[states];
        Arrays.fill(weight, 1);
        for (int i = states - 1; i > 0; i--) weight[link[byLength[i]]] += weight[byLength[i]];
        free[0] = 1;
        for (int i = 1; i < states; i++) { // preorder of the link tree
            int x = byLength[i], p = link[x];
            place[x] = free[p];
            free[p] += weight[x];
            free[x] = place[x] + 1;
            low[place[x]] = len[p];
        }
        table = new int[32 - Integer.numberOfLeadingZeros(states)][];
        table[0] = low;
        for (int k = 1; k < table.length; k++) {
            table[k] = new int[states - (1 << k) + 1];
            for (int i = 0; i < table[k].length; i++) {
                table[k][i] = Math.min(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
            }
        }
        TreeSet<Integer> places = new TreeSet<>();
        long[] total = new long[n + 1];
        int[] stack = new int[2 * n + 2];
        int top = 1;
        stack[0] = 1;
        while (top > 0) {
            int v = stack[--top];
            if (v < 0) {
                places.remove(place[state[-v]]);
                continue;
            }
            int x = place[state[v]], old = 0;
            Integer a = places.lower(x), b = places.higher(x);
            if (a != null) old = common(a, x);
            if (b != null) old = Math.max(old, common(x, b));
            total[v] = total[parent[v]] + depth[v] - old;  // viz: atom
            places.add(x);
            stack[top++] = -v;
            for (int w = firstKid[v]; w != 0; w = nextKid[w]) stack[top++] = w;
        }
        return Arrays.copyOfRange(total, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long x : lineVarieties(n, parent, " " + in.next())) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
