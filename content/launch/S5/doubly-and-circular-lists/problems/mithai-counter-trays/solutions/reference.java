import java.io.*;
import java.util.*;

public class Main {
    // Two doubly linked lists in one array pool, most recently used first.
    // Class 1 (regular): sentinels 0 (head) and 1 (tail). Class 2 (festival): sentinels 2 and 3.
    // Every tray is one node; where[key] is its node (or -1 when it is not on the counter).
    static int[] tkey, tval, tcls, prv, nxt, where;
    static int used = 4, sz = 0, cap = 0;

    static int headOf(int cls) { return cls == 1 ? 0 : 2; }
    static int tailOf(int cls) { return cls == 1 ? 1 : 3; }

    static void unlinkNode(int node) {
        nxt[prv[node]] = nxt[node];
        prv[nxt[node]] = prv[node];
    }

    static void addFront(int node, int cls) {
        int head = headOf(cls), first = nxt[head];
        prv[node] = head;
        nxt[node] = first;
        prv[first] = node;
        nxt[head] = node;
        tcls[node] = cls;
    }

    static int getTray(int key) {
        int node = where[key];
        if (node == -1) {
            int value = -1;  // viz: miss
            return value;
        }
        // A hit is a use: move the tray to the front of its own class list.
        unlinkNode(node);
        addFront(node, tcls[node]);
        int value = tval[node];  // viz: hit
        return value;
    }

    static void putTray(int key, int value, int cls) {
        int node = where[key];
        if (node != -1) {
            // Update: new value, maybe a new class; it is now the most recent of that class.
            unlinkNode(node);
            tval[node] = value;
            addFront(node, cls);  // viz: update
            return;
        }
        if (sz == cap) {
            // Evict the least recently used tray of class 1; only if there is none, of class 2.
            int victimCls = nxt[headOf(1)] != tailOf(1) ? 1 : 2;
            int victim = prv[tailOf(victimCls)];
            unlinkNode(victim);
            where[tkey[victim]] = -1;
            int gone = tkey[victim];  // viz: evict
            sz--;
        }
        node = used++;
        tkey[node] = key;
        tval[node] = value;
        addFront(node, cls);
        where[key] = node;
        sz++;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        cap = in.nextInt();
        int q = in.nextInt();
        tkey = new int[q + 4];
        tval = new int[q + 4];
        tcls = new int[q + 4];
        prv = new int[q + 4];
        nxt = new int[q + 4];
        where = new int[100001];
        Arrays.fill(where, -1);
        nxt[0] = 1; prv[1] = 0; prv[0] = -1; nxt[1] = -1;
        nxt[2] = 3; prv[3] = 2; prv[2] = -1; nxt[3] = -1;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            if (op.equals("get")) {
                out.append(getTray(in.nextInt())).append('\n');
            } else {
                int key = in.nextInt(), value = in.nextInt(), cls = in.nextInt();
                putTray(key, value, cls);
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
