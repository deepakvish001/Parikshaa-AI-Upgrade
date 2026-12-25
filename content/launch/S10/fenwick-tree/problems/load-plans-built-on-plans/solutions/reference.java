import java.io.*;
import java.util.*;

public class Main {
    static long[] tree;

    static void add(int i, long delta) {
        for (; i < tree.length; i += i & -i) tree[i] += delta;
    }

    static long prefix(int i) {
        long total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    // changes[k-1] = {p, h, x} makes plan k. asks[j] = {v, l, r}. Return the answers.
    static long[] planTotals(int n, int[] load, int[][] changes, int[][] asks) {
        int m = changes.length;
        List<List<Integer>> children = new ArrayList<>(), questions = new ArrayList<>();
        for (int k = 0; k <= m; k++) {
            children.add(new ArrayList<>());
            questions.add(new ArrayList<>());
        }
        for (int k = 1; k <= m; k++) children.get(changes[k - 1][0]).add(k);
        for (int j = 0; j < asks.length; j++) questions.get(asks[j][0]).add(j);
        int[] value = new int[n + 1], old = new int[m + 1];
        tree = new long[n + 1];
        long[] answer = new long[asks.length];
        for (int i = 1; i <= n; i++) {
            value[i] = load[i - 1];
            add(i, value[i]);
        }
        int[] stack = new int[2 * m + 2];
        int top = 1;
        while (top > 0) {
            int k = stack[--top];
            if (k >= 0) {
                if (k > 0) {
                    int h = changes[k - 1][1], x = changes[k - 1][2];
                    old[k] = value[h];
                    add(h, x - value[h]);
                    value[h] = x;  // viz: enter
                    stack[top++] = ~k;
                }
                for (int j : questions.get(k)) answer[j] = prefix(asks[j][2]) - prefix(asks[j][1] - 1);
                for (int c : children.get(k)) stack[top++] = c;
            } else {
                k = ~k;
                int h = changes[k - 1][1];
                add(h, old[k] - value[h]);
                value[h] = old[k];  // viz: leave
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] load = new int[n];
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        int[][] changes = new int[m][3], asks = new int[q][3];
        for (int[] c : changes) for (int t = 0; t < 3; t++) c[t] = in.nextInt();
        for (int[] a : asks) for (int t = 0; t < 3; t++) a[t] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : planTotals(n, load, changes, asks)) out.append(v).append(' ');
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
