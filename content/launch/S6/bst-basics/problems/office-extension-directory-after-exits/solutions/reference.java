import java.io.*;
import java.util.*;

public class Main {
    // Return the remaining numbers in top-first order.
    static List<Integer> removeStaff(int n, int[] val, int[] left, int[] right, int[] leavers) {
        int root = 1;
        for (int x : leavers) {
            int above = 0, node = root;
            while (node != 0 && val[node] != x) {
                above = node;
                node = x < val[node] ? left[node] : right[node];
            }
            if (node == 0) continue;
            if (left[node] != 0 && right[node] != 0) {
                int lowUp = node, low = left[node];
                while (right[low] != 0) {
                    lowUp = low;
                    low = right[low];
                }
                int highUp = node, high = right[node];
                while (left[high] != 0) {
                    highUp = high;
                    high = left[high];
                }
                boolean takeLow = x - val[low] <= val[high] - x;
                int pick = takeLow ? low : high;
                val[node] = val[pick];
                above = takeLow ? lowUp : highUp;
                node = pick;
            }
            int child = left[node] != 0 ? left[node] : right[node];  // viz: unlink
            if (above == 0) root = child;
            else if (left[above] == node) left[above] = child;
            else right[above] = child;
        }
        List<Integer> order = new ArrayList<>();
        int[] todo = new int[n + 1];
        int top = 0;
        if (root != 0) todo[top++] = root;
        while (top > 0) {
            int u = todo[--top];
            order.add(val[u]);
            if (right[u] != 0) todo[top++] = right[u];
            if (left[u] != 0) todo[top++] = left[u];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int q = in.nextInt();
        int[] leavers = new int[q];
        for (int i = 0; i < q; i++) leavers[i] = in.nextInt();
        List<Integer> order = removeStaff(n, val, left, right, leavers);
        StringBuilder out = new StringBuilder();
        if (order.isEmpty()) out.append(-1);
        for (int v : order) out.append(v).append(' ');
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
