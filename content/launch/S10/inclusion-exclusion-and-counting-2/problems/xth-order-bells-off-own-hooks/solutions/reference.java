import java.io.*;
import java.util.*;

public class Main {
    static int[] xthOrder(int n, long x) {
        final int top = 20;
        long[][] ways = new long[top + 1][top + 1];
        ways[0][0] = 1;
        for (int m = 1; m <= top; m++) {
            ways[m][0] = m * ways[m - 1][0];
            for (int f = 1; f <= m; f++) ways[m][f] = ways[m][f - 1] - ways[m - 1][f - 1];
        }
        if (n <= top && ways[n][n] < x) return new int[0];
        boolean[] used = new boolean[n + 3];
        int[] order = new int[n];
        int low = 1;
        for (int hook = 1; hook <= n; hook++) {
            int left = n - hook, bell = 0;
            while (used[low]) low++;
            if (left > top) {
                bell = low;
                if (bell == hook) {
                    bell++;
                    while (used[bell]) bell++;
                }
            } else {
                int[] free = new int[top + 1];
                int count = 0, later = 0;
                for (int b = low; b <= n; b++)
                    if (!used[b]) {
                        free[count++] = b;
                        if (b > hook) later++;
                    }
                for (int i = 0; i < count; i++) {
                    if (free[i] == hook) continue;
                    bell = free[i];
                    long block = ways[left][later - (bell > hook ? 1 : 0)];
                    if (x <= block) break;
                    x -= block;  // viz: skip
                }
            }
            used[bell] = true;
            order[hook - 1] = bell;  // viz: put
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        int[] order = xthOrder(n, x);
        StringBuilder out = new StringBuilder();
        for (int bell : order) out.append(bell).append(' ');
        System.out.println(order.length == 0 ? "-1" : out.toString().trim());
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
