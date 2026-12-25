import java.io.*;
import java.util.*;

public class Main {
    static int a, size, top;
    static int[] head, next, to, roleOf, owner, par, st;
    static boolean[] reached, seen;

    static void augment(int y) {
        while (y >= 0) {
            int x = par[y], following = roleOf[x];
            roleOf[x] = y;
            owner[y] = x;
            y = following;
        }
    }

    static boolean step(int x, int y) {
        seen[y] = true;
        par[y] = x;
        if (owner[y] < 0) {
            augment(y);
            return true;
        }
        reached[owner[y]] = true;
        st[top++] = owner[y];
        return false;
    }

    static boolean grow() {
        while (top > 0) {
            int x = st[--top];
            for (int e = head[x]; e >= 0; e = next[e])
                if (!seen[to[e]] && step(x, to[e])) return true;
        }
        return false;
    }

    static void add(int e, int x, int y) {
        to[e] = y;
        next[e] = head[x];
        head[x] = e;  // viz: add
        if (!reached[x] || seen[y]) return;
        top = 0;
        if (!step(x, y) && !grow()) return;
        size++;
        Arrays.fill(seen, false);
        top = 0;
        for (int u = 0; u < a; u++) {
            reached[u] = roleOf[u] < 0;
            if (reached[u]) st[top++] = u;
        }
        grow();
    }
    // pairs[i] = {actor, role} from 1; drops = offer numbers from 1. Return q + 1 answers.
    static int[] rolesAfterDrops(int actors, int b, int[][] pairs, int[] drops) {
        a = actors;
        size = 0;
        int k = pairs.length, q = drops.length;
        head = new int[a];
        next = new int[k];
        to = new int[k];
        roleOf = new int[a];
        owner = new int[b];
        par = new int[b];
        st = new int[a + b + 1];
        reached = new boolean[a];
        seen = new boolean[b];
        Arrays.fill(head, -1);
        Arrays.fill(roleOf, -1);
        Arrays.fill(owner, -1);
        Arrays.fill(reached, true);
        boolean[] gone = new boolean[k];
        for (int d : drops) gone[d - 1] = true;
        for (int i = 0; i < k; i++)
            if (!gone[i]) add(i, pairs[i][0] - 1, pairs[i][1] - 1);
        int[] answers = new int[q + 1];
        answers[q] = size;
        for (int i = q - 1; i >= 0; i--) {
            int e = drops[i] - 1;
            add(e, pairs[e][0] - 1, pairs[e][1] - 1);
            answers[i] = size;  // viz: rec
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[][] pairs = new int[k][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        int[] drops = new int[q];
        for (int i = 0; i < q; i++) drops[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : rolesAfterDrops(a, b, pairs, drops)) out.append(v).append(' ');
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
