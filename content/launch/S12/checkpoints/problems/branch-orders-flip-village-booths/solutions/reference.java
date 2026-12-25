import java.io.*;
import java.util.*;

public class Main {
    static int sz, height;
    static int[] on, both, none, lazy;
    static void flipNode(int i, int length) {
        on[i] = length - on[i];
        int t = both[i];
        both[i] = none[i];
        none[i] = t;
        if (i < sz) lazy[i] ^= 1;
    }
    static void pushDown(int leaf) {
        for (int h = height; h > 0; h--) {
            int i = leaf >> h;
            if (lazy[i] == 1) {
                flipNode(2 * i, 1 << (h - 1));
                flipNode(2 * i + 1, 1 << (h - 1));
                lazy[i] = 0;
            }
        }
    }
    static void join(int i) {
        on[i] = on[2 * i] + on[2 * i + 1];
        both[i] = both[2 * i] + both[2 * i + 1];
        none[i] = none[2 * i] + none[2 * i + 1];
    }
    static void pullUp(int leaf) {
        for (int i = leaf >> 1, length = 2; i > 0; i >>= 1, length *= 2) {
            join(i);
            if (lazy[i] == 1) {
                on[i] = length - on[i];
                int t = both[i];
                both[i] = none[i];
                none[i] = t;
            }
        }
    }
    // parent[i] for i = 2..n; open is a string of 0 and 1; requests are {kind, v}. Return the answers of kind 2.
    static List<Integer> boothGroups(int n, int[] parent, String open, int[][] requests) {
        int[] span = new int[n + 1], start = new int[n + 1], spot = new int[n + 1];
        for (int v = 1; v <= n; v++) span[v] = spot[v] = 1;
        for (int v = n; v > 1; v--) span[parent[v]] += span[v];
        for (int v = 2; v <= n; v++) {
            start[v] = spot[parent[v]];
            spot[parent[v]] += span[v];
            spot[v] = start[v] + 1;
        }
        sz = 1;
        height = 0;
        while (sz < n) {
            sz *= 2;
            height++;
        }
        on = new int[2 * sz];
        both = new int[2 * sz];
        none = new int[2 * sz];
        lazy = new int[sz];
        for (int v = 1; v <= n; v++) {
            int leaf = sz + start[v];
            int mine = open.charAt(v - 1) - '0';
            int above = v > 1 ? open.charAt(parent[v] - 1) - '0' : 0;
            on[leaf] = mine;
            both[leaf] = mine & above;
            none[leaf] = (1 - mine) & (1 - above);
        }
        for (int i = sz - 1; i > 0; i--) join(i);
        List<Integer> answers = new ArrayList<>();
        for (int[] request : requests) {
            int kind = request[0], v = request[1];
            int first = sz + start[v], last = first + span[v] - 1;
            pushDown(first);  // viz: request
            pushDown(last);
            int opened = 0, links = 0;
            for (int lo = first, hi = last + 1, length = 1; lo < hi; lo >>= 1, hi >>= 1, length *= 2) {
                if ((lo & 1) == 1) {
                    if (kind == 1) flipNode(lo, length);
                    else {
                        opened += on[lo];
                        links += both[lo];
                    }
                    lo++;
                }
                if ((hi & 1) == 1) {
                    --hi;
                    if (kind == 1) flipNode(hi, length);
                    else {
                        opened += on[hi];
                        links += both[hi];
                    }
                }
            }
            if (kind == 1) {
                pullUp(first);
                pullUp(last);
            }
            pushDown(first);
            int mine = on[first];
            int above = mine == 1 ? both[first] : 1 - none[first];
            if (kind == 1) {
                above ^= 1;
                both[first] = mine & above;
                none[first] = (1 - mine) & (1 - above);
                pullUp(first);
            } else {
                answers.add(opened - links + (mine & above));
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        String open = in.next();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] requests = new int[q][2];
        for (int[] request : requests) {
            request[0] = in.nextInt();
            request[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : boothGroups(n, parent, open, requests)) out.append(x).append('\n');
        System.out.print(out);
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
