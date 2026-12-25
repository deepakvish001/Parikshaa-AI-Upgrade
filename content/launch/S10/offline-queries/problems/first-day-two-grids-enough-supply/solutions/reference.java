import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] group, int x) {
        while (group[x] != x) {
            group[x] = group[group[x]];
            x = group[x];
        }
        return x;
    }

    // supply[i] belongs to substation i + 1. Line of day d joins us[d - 1] and vs[d - 1].
    static int[] firstDays(int[] supply, int[] us, int[] vs, int[] asksA, int[] asksB, long[] needs) {
        int n = supply.length, m = us.length, q = needs.length;
        int[] low = new int[q], high = new int[q], group = new int[n + 1], head = new int[m + 1], link = new int[q];
        long[] total = new long[n + 1];
        Arrays.fill(high, m + 1);
        boolean open = true;
        while (open) {
            Arrays.fill(head, -1);
            for (int j = 0; j < q; j++) {
                if (low[j] < high[j]) {
                    int mid = (low[j] + high[j]) / 2;
                    link[j] = head[mid];
                    head[mid] = j;
                }
            }
            for (int i = 0; i <= n; i++) group[i] = i;
            for (int i = 1; i <= n; i++) total[i] = supply[i - 1];
            for (int day = 0; day <= m; day++) {
                if (day > 0) {
                    int u = root(group, us[day - 1]), v = root(group, vs[day - 1]);
                    if (u != v) {
                        group[u] = v;
                        total[v] += total[u];  // viz: join
                    }
                }
                for (int j = head[day]; j >= 0; j = link[j]) {
                    int x = root(group, asksA[j]), y = root(group, asksB[j]);
                    long have = total[x] + (x != y ? total[y] : 0);
                    if (have >= needs[j]) {
                        high[j] = day;  // viz: enough
                    } else {
                        low[j] = day + 1;  // viz: short
                    }
                }
            }
            open = false;
            for (int j = 0; j < q; j++) open = open || low[j] < high[j];
        }
        for (int j = 0; j < q; j++)
            if (low[j] > m) low[j] = -1;
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] supply = new int[n], us = new int[m], vs = new int[m], asksA = new int[q], asksB = new int[q];
        long[] needs = new long[q];
        for (int i = 0; i < n; i++) supply[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            us[i] = in.nextInt();
            vs[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            asksA[i] = in.nextInt();
            asksB[i] = in.nextInt();
            needs[i] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (int d : firstDays(supply, us, vs, asksA, asksB, needs)) sb.append(d).append('\n');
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
