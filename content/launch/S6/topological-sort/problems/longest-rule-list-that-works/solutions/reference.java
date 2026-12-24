import java.io.*;
import java.util.*;

public class Main {
    // Kahn on the first k rules; returns how many spots were placed into order.
    static int orderFor(int n, int[] u, int[] v, int k, int[] order) {
        int[] head = new int[n + 1], link = new int[k + 1], waiting = new int[n + 1];
        for (int i = 0; i < k; i++) {
            link[i + 1] = head[u[i]];
            head[u[i]] = i + 1;
            waiting[v[i]]++;
        }
        PriorityQueue<Integer> ready = new PriorityQueue<>();
        for (int x = 1; x <= n; x++)
            if (waiting[x] == 0) ready.add(x);
        int done = 0;
        while (!ready.isEmpty()) {
            int spot = ready.poll();
            order[done++] = spot;  // viz: visit
            for (int e = head[spot]; e > 0; e = link[e])
                if (--waiting[v[e - 1]] == 0) ready.add(v[e - 1]);
        }
        return done;
    }
    // rule i is u[i] before v[i]. Return k and fill order.
    static int longestPrefix(int n, int[] u, int[] v, int[] order) {
        int low = 0, high = u.length;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (orderFor(n, u, v, mid, order) == n) low = mid;
            else high = mid - 1;
        }
        orderFor(n, u, v, low, order);
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] order = new int[n];
        System.out.println(longestPrefix(n, u, v, order));
        StringBuilder out = new StringBuilder();
        for (int x : order) out.append(x).append(' ');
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
