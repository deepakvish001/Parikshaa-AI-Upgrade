import java.io.*;
import java.util.*;

public class Main {
    // kids[u] holds the ids of the alive children of u. Closing v: remove v from its parent's set
    // (a set no loop is walking), then walk v's subtree with our own stack. For each record u we
    // first copy its children onto the stack, and only then empty kids[u] with clear(). So no set
    // is changed while a for-each walks it (no ConcurrentModificationException), and there is no
    // recursion to overflow the stack on a chain. Every record is closed at most once.
    static int[] par;
    static TreeSet<Integer>[] kids;
    static boolean[] alive;
    static long aliveCount;

    static int closeRecord(int v) {
        if (!alive[v]) return 0;
        if (par[v] != 0) kids[par[v]].remove(v);
        int removed = 0;
        ArrayDeque<Integer> st = new ArrayDeque<>();
        st.push(v);
        while (!st.isEmpty()) {
            int u = st.pop();
            alive[u] = false;
            removed++;
            for (int c : kids[u].descendingSet()) st.push(c);
            kids[u].clear();                                                       // viz: close
        }
        aliveCount -= removed;
        return removed;
    }

    @SuppressWarnings("unchecked")
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), m = nextInt(in);
        par = new int[n + 1];
        kids = new TreeSet[n + 1];
        alive = new boolean[n + 1];
        for (int i = 1; i <= n; i++) {
            kids[i] = new TreeSet<>();
            alive[i] = true;
        }
        for (int i = 1; i <= n; i++) {
            par[i] = nextInt(in);
            if (par[i] != 0) kids[par[i]].add(i);
        }
        aliveCount = n;
        StringBuilder sb = new StringBuilder();
        while (m-- > 0) {
            int t = nextInt(in);
            long res;
            if (t == 2) res = aliveCount;
            else {
                int v = nextInt(in);
                res = (t == 1) ? closeRecord(v) : kids[v].size();
            }
            sb.append(res).append('\n');                                           // viz: answer
        }
        System.out.print(sb);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int ret = 0, b = in.read();
        while (b < '0' || b > '9') b = in.read();
        while (b >= '0' && b <= '9') {
            ret = ret * 10 + (b - '0');
            b = in.read();
        }
        return ret;
    }
}
