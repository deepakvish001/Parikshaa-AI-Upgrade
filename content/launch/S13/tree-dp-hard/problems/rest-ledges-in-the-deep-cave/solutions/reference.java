import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n and cost[i] for i = 1..n. Return the least cost.
    static long leastLedges(int n, int k, int[] up, long[] cost) {
        int[] size = new int[n + 1], deep = new int[n + 1], big = new int[n + 1];
        int[] pos = new int[n + 1], room = new int[n + 1], at = new int[n];
        Arrays.fill(size, 1);
        size[0] = 0;
        for (int v = n; v > 1; v--) {
            int p = up[v];
            size[p] += size[v];
            if (big[p] == 0 || deep[v] + 1 > deep[p]) {
                deep[p] = deep[v] + 1;
                big[p] = v;
            }
        }
        for (int v = 1; v <= n; v++) {
            int p = up[v];
            if (v > 1 && big[p] == v) {
                pos[v] = pos[p] + 1;
            } else if (v > 1) {
                pos[v] = room[p];
                room[p] += size[v];
            }
            room[v] = pos[v] + 1 + size[big[v]];
            at[pos[v]] = v;
        }
        // gap[x + d]: the difference d of the chamber at place x. after: the next place with a gap.
        long[] gap = new long[n], total = new long[n];
        int[] after = new int[n], first = new int[n];
        long answer = 0;
        for (int x = n - 1; x >= 0; x--) {
            int v = at[x], head = n;
            long have = 0;
            if (big[v] != 0) {
                have = total[x + 1];
                head = first[x + 1];
            }
            for (int y = x + 1 + size[big[v]]; y < x + size[v]; y += size[at[y]]) {
                int d = deep[at[y]];
                while (head <= x + 1 + d) head = after[head];
                for (int j = d; j >= 0; j--) {
                    gap[x + 1 + j] += gap[y + j];
                    if (gap[x + 1 + j] != 0) {
                        after[x + 1 + j] = head;
                        head = x + 1 + j;
                    }
                }
                have += total[y];
            }
            long extra = have - cost[v];
            while (extra > 0) {
                long cut = Math.min(extra, gap[head]);
                gap[head] -= cut;
                extra -= cut;
                if (gap[head] == 0) head = after[head];
            }
            if (extra < 0) {
                gap[x] = -extra;
                after[x] = head;
                head = x;
            }
            total[x] = cost[v];
            if (k - 1 <= deep[v]) {
                int old = x + k - 1;
                answer += gap[old];
                total[x] -= gap[old];
                gap[old] = 0;
            }
            first[x] = head;  // viz: done
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] cost = new long[n + 1];
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) cost[i] = in.nextLong();
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        System.out.println(leastLedges(n, k, up, cost));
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
