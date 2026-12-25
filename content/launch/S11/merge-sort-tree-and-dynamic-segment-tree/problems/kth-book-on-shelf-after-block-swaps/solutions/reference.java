import java.io.*;
import java.util.*;

public class Main {
    static final int ROOM = 1 << 22;
    static int[] L = new int[ROOM], R = new int[ROOM], on = new int[ROOM];
    static boolean[] mark = new boolean[ROOM];
    static int used;

    static int make(int length) {
        used++;
        on[used] = length;
        return used;
    }

    static void flipRange(int v, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) {
            mark[v] = !mark[v];
            on[v] = hi - lo + 1 - on[v];  // viz: whole
            return;
        }
        int mid = lo + (hi - lo) / 2;
        if (l <= mid) {
            if (L[v] == 0) L[v] = make(mid - lo + 1);
            flipRange(L[v], lo, mid, l, r);
        }
        if (r > mid) {
            if (R[v] == 0) R[v] = make(hi - mid);
            flipRange(R[v], mid + 1, hi, l, r);
        }
        int inside = (L[v] != 0 ? on[L[v]] : mid - lo + 1) + (R[v] != 0 ? on[R[v]] : hi - mid);
        on[v] = mark[v] ? hi - lo + 1 - inside : inside;
    }

    // events[j] is {1, l, r} or {2, k, 0}. Return the answers of the events of type 2.
    static List<Integer> kthOnShelf(int n, int[][] events) {
        used = 0;
        int root = make(n);
        List<Integer> out = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                flipRange(root, 1, n, e[1], e[2]);
                continue;
            }
            int k = e[1], v = root, lo = 1, hi = n;
            boolean turned = false;
            if (k > on[root]) {
                out.add(-1);
                continue;
            }
            while (v != 0 && lo < hi) {
                turned ^= mark[v];
                int mid = lo + (hi - lo) / 2;
                int left = L[v] != 0 ? on[L[v]] : mid - lo + 1;
                if (turned) left = mid - lo + 1 - left;
                if (k <= left) {
                    v = L[v];
                    hi = mid;
                } else {
                    k -= left;
                    v = R[v];
                    lo = mid + 1;
                }
            }
            out.add(lo + k - 1);  // viz: found
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : kthOnShelf(n, events)) sb.append(x).append('\n');
        System.out.print(sb);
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
