import java.io.*;
import java.util.*;

public class Main {
    static int[] v, tree, flag;

    static void refresh(int n, int j) {
        if (j < 1 || j >= n) return;
        int now = v[j + 1] > v[j] ? 1 : 0;
        int change = now - flag[j];
        flag[j] = now;
        for (; change != 0 && j <= n; j += j & -j) tree[j] += change;
    }

    static int upto(int j) {
        int s = 0;
        for (; j > 0; j -= j & -j) s += tree[j];
        return s;
    }

    // ops[k] is {1, i, x} or {2, l, r}. Return the answers of the type 2 messages.
    static List<Integer> risingJoints(int n, int[] volt, int[][] ops) {
        v = new int[n + 1];
        tree = new int[n + 1];
        flag = new int[n + 1];
        for (int i = 1; i <= n; i++) v[i] = volt[i - 1];
        for (int j = 1; j < n; j++) refresh(n, j);
        List<Integer> out = new ArrayList<>();
        for (int[] op : ops) {
            int t = op[0], a = op[1], b = op[2];
            if (t == 1) {
                v[a] = b;
                refresh(n, a - 1);
                refresh(n, a);
            } else {
                out.add(upto(b - 1) - upto(a - 1));  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] volt = new int[n];
        for (int i = 0; i < n; i++) volt[i] = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops) for (int k = 0; k < 3; k++) op[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : risingJoints(n, volt, ops)) sb.append(x).append('\n');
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
