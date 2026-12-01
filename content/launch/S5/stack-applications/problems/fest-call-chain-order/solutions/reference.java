import java.io.*;
import java.util.*;

public class Main {
    // kids[v] lists the juniors of v in increasing order.
    // Preorder with our own stack (no recursion: the chain can be 10^5 deep): pop a person,
    // record the call, push the juniors in DECREASING order so the smallest is on top.
    static int[] callOrder(int n, List<List<Integer>> kids) {
        int[] order = new int[n];
        int cnt = 0;
        int[] st = new int[n];
        int sz = 0;
        st[sz++] = 1;
        while (sz > 0) {
            int u = st[--sz];
            order[cnt++] = u;  // viz: call
            List<Integer> ks = kids.get(u);
            for (int k = ks.size() - 1; k >= 0; k--) {
                st[sz++] = ks.get(k);  // viz: push
            }
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        List<List<Integer>> kids = new ArrayList<>();
        for (int v = 0; v <= n; v++) kids.add(new ArrayList<>());
        for (int i = 2; i <= n; i++) kids.get(in.nextInt()).add(i);  // already increasing
        int[] order = callOrder(n, kids);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(order[i]);
        }
        System.out.println(out);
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
