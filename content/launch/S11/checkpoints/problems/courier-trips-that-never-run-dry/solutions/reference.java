import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, cost, subSize, up, order;
    static boolean[] gone;

    static int findCentroid(int start) {
        int count = 1;
        order[0] = start;
        up[start] = 0;
        for (int i = 0; i < count; i++) {
            int x = order[i];
            for (int e = head[x]; e >= 0; e = next[e])
                if (to[e] != up[x] && !gone[to[e]]) {
                    up[to[e]] = x;
                    order[count++] = to[e];
                }
        }
        for (int i = 0; i < count; i++) subSize[order[i]] = 1;
        for (int i = count - 1; i >= 0; i--) {
            int x = order[i];
            if (2 * subSize[x] >= count) return x;
            subSize[up[x]] += subSize[x];
        }
        return start;
    }

    static long meet(long[] have, int h, long[] need, int m) {
        Arrays.sort(have, 0, h);
        Arrays.sort(need, 0, m);
        long total = 0;
        int at = 0;
        for (int i = 0; i < h; i++) {
            while (at < m && need[at] <= have[i]) at++;
            total += at;
        }
        return total;
    }

    // road i joins u[i] and v[i] with money effect w[i]. Return the number of possible ordered trips.
    static long countTrips(int n, long K, int[] u, int[] v, int[] w) {
        head = new int[n + 1];
        next = new int[2 * n];
        to = new int[2 * n];
        cost = new int[2 * n];
        subSize = new int[n + 1];
        up = new int[n + 1];
        order = new int[n + 1];
        gone = new boolean[n + 1];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int i = 0; i < u.length; i++) {
            to[edges] = v[i];
            cost[edges] = w[i];
            next[edges] = head[u[i]];
            head[u[i]] = edges++;
            to[edges] = u[i];
            cost[edges] = w[i];
            next[edges] = head[v[i]];
            head[v[i]] = edges++;
        }
        long[] allHave = new long[n + 1], allNeed = new long[n + 1];
        long[] have = new long[n + 1], need = new long[n + 1];
        int[] node = new int[n + 1], parent = new int[n + 1];
        long[] sum = new long[n + 1], toC = new long[n + 1], fromC = new long[n + 1];
        long answer = 0;
        int[] waiting = new int[2 * n + 1];
        int left = 0;
        waiting[left++] = 1;
        while (left > 0) {
            int c = findCentroid(waiting[--left]);
            gone[c] = true;
            int allH = 1, allM = 1;
            allHave[0] = K;
            allNeed[0] = 0;
            for (int e = head[c]; e >= 0; e = next[e]) {
                int first = to[e];
                if (gone[first]) continue;
                waiting[left++] = first;
                int h = 0, m = 0, top = 1;
                node[0] = first;
                parent[0] = c;
                sum[0] = cost[e];
                toC[0] = Math.max(0, -(long) cost[e]);
                fromC[0] = toC[0];
                while (top > 0) {
                    top--;
                    int x = node[top], p = parent[top];
                    long total = sum[top], a = toC[top], b = fromC[top];
                    if (a <= K) have[h++] = K + total;
                    need[m++] = b;
                    for (int f = head[x]; f >= 0; f = next[f]) {
                        int y = to[f];
                        if (y != p && !gone[y]) {
                            long s = total + cost[f];
                            node[top] = y;
                            parent[top] = x;
                            sum[top] = s;
                            toC[top] = Math.max(0, a - cost[f]);
                            fromC[top] = Math.max(b, -s);
                            top++;
                        }
                    }
                }
                System.arraycopy(have, 0, allHave, allH, h);
                System.arraycopy(need, 0, allNeed, allM, m);
                allH += h;
                allM += m;
                answer -= meet(have, h, need, m);
            }
            answer += meet(allHave, allH, allNeed, allM) - 1;  // viz: split
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long K = in.nextLong();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(countTrips(n, K, u, v, w));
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
