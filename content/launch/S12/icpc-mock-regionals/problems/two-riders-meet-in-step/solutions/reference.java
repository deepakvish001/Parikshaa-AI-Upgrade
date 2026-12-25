import java.io.*;
import java.util.*;

public class Main {
    static int[] meetingDays(int n, int[][] roads, int[][] asks) {
        int never = 1000000000;
        int[] par = new int[n + 1], size = new int[n + 1], link = new int[n + 1];
        int[] flip = new int[n + 1], odd = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            par[i] = i;
            size[i] = 1;
            link[i] = never;
            odd[i] = never;
        }
        for (int day = 1; day <= roads.length; day++) {
            int u = roads[day - 1][0], v = roads[day - 1][1];
            int cu = 0, cv = 0;
            while (par[u] != u) { cu ^= flip[u]; u = par[u]; }
            while (par[v] != v) { cv ^= flip[v]; v = par[v]; }
            if (u == v) {  // viz: open
                if (cu == cv && odd[u] == never) odd[u] = day;
                continue;
            }
            if (size[u] < size[v]) { int t = u; u = v; v = t; }
            par[v] = u;
            size[u] += size[v];
            link[v] = day;
            flip[v] = cu ^ cv ^ 1;
            if (odd[v] != never && odd[u] == never) odd[u] = day;
        }
        int[] result = new int[asks.length];
        for (int j = 0; j < asks.length; j++) {
            int a = asks[j][0], b = asks[j][1];
            int ca = 0, cb = 0, joined = 0;
            while (a != b) {
                if (link[a] < link[b]) { joined = link[a]; ca ^= flip[a]; a = par[a]; }
                else if (link[b] < never) { joined = link[b]; cb ^= flip[b]; b = par[b]; }
                else break;
            }
            if (a != b) result[j] = -1;
            else if (ca == cb) result[j] = joined;
            else {
                while (odd[a] == never && par[a] != a) { joined = link[a]; a = par[a]; }
                result[j] = odd[a] == never ? -1 : Math.max(joined, odd[a]);
            }
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][];
        for (int i = 0; i < m; i++) roads[i] = new int[] {in.nextInt(), in.nextInt()};
        int[][] asks = new int[q][];
        for (int i = 0; i < q; i++) asks[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (int day : meetingDays(n, roads, asks)) out.append(day).append('\n');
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
