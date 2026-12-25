import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] and cost[i] belong to tower i (index 0 is unused).
    static long cheapestStaff(int n, int[] nxt, long[] cost) {
        long far = 1L << 60;
        int[] waiting = new int[n + 1], ready = new int[n + 1], loop = new int[n + 1];
        for (int i = 1; i <= n; i++) waiting[nxt[i]]++;
        long[][] own = new long[n + 1][3];
        int size = 0;
        for (int i = 1; i <= n; i++) {
            own[i][0] = cost[i];
            if (waiting[i] == 0) ready[size++] = i;
        }
        for (int k = 0; k < size; k++) {
            int u = ready[k], p = nxt[u];
            long a = own[u][0], b = own[u][1], c = own[u][2];
            own[p][0] += Math.min(a, b);
            own[p][1] += Math.min(a, c);
            own[p][2] += a;  // viz: up
            if (--waiting[p] == 0) ready[size++] = p;
        }
        long total = 0;
        for (int start = 1; start <= n; start++) {
            if (waiting[start] == 0) continue;
            int len = 0;
            for (int x = start; waiting[x] != 0; x = nxt[x]) {
                waiting[x] = 0;
                loop[len++] = x;
            }
            long[] first = own[loop[0]];
            long best = len == 1 ? first[0] : far;
            if (len > 1) {
                for (int s = 0; s < 3; s++) {
                    long[] last = own[loop[len - 1]];
                    long a = last[0], b = s == 0 ? last[1] : far, c = s == 1 ? last[2] : far;
                    for (int i = len - 2; i > 0; i--) {
                        long[] f = own[loop[i]];
                        long na = f[0] + Math.min(a, Math.min(b, c)), nb = f[1] + a, nc = f[2] + b;
                        a = na;
                        b = nb;
                        c = nc;
                    }
                    long tail = s == 0 ? Math.min(a, Math.min(b, c)) : s == 1 ? a : b;
                    best = Math.min(best, first[s] + tail);
                }
            }
            total += best;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] nxt = new int[n + 1];
        long[] cost = new long[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        for (int i = 1; i <= n; i++) cost[i] = in.nextLong();
        System.out.println(cheapestStaff(n, nxt, cost));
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
