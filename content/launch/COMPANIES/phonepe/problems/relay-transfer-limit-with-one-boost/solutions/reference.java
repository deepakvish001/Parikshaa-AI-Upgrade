import java.io.*;
import java.util.*;

public class Main {
    static int n, k, b;
    static int[] head, nextEdge, target, cap;

    static int fewest(long x) {
        int[] dist = new int[2 * n + 2], queue = new int[2 * n + 2];
        Arrays.fill(dist, -1);
        dist[2] = 0;
        queue[0] = 2;
        int size = 1;
        for (int at = 0; at < size; at++) {
            int state = queue[at], u = state >> 1, used = state & 1;
            if (u == n) return dist[state];
            if (dist[state] >= k) continue;
            for (int e = head[u]; e >= 0; e = nextEdge[e]) {
                int nxt;
                if (cap[e] >= x) nxt = 2 * target[e] + used;
                else if (used == 0 && (long) cap[e] + b >= x) nxt = 2 * target[e] + 1;
                else continue;
                if (dist[nxt] < 0) {
                    dist[nxt] = dist[state] + 1;
                    queue[size++] = nxt;
                }
            }
        }
        return -1;
    }

    // Return {amount, links}, or {-1, 0} when no route of at most k links exists.
    static long[] largestTransfer(int banks, int most, int boost, int[] from, int[] to, int[] limit) {
        n = banks;
        k = most;
        b = boost;
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nextEdge = new int[from.length];
        target = to;
        cap = limit;
        for (int i = 0; i < from.length; i++) {
            nextEdge[i] = head[from[i]];
            head[from[i]] = i;
        }
        int links = fewest(1);
        if (links < 0) return new long[] {-1, 0};
        long low = 1, high = 2000000000L;
        while (low < high) {
            long mid = (low + high + 1) / 2;
            int found = fewest(mid);
            if (found < 0) {
                high = mid - 1;  // viz: no
            } else {
                low = mid; links = found;  // viz: yes
            }
        }
        return new long[] {low, links};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), b = in.nextInt();
        int[] from = new int[m], to = new int[m], limit = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
            limit[i] = in.nextInt();
        }
        long[] answer = largestTransfer(n, k, b, from, to, limit);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
