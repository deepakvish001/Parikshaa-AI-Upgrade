import java.io.*;
import java.util.*;

public class Main {
    static boolean possible(int n, int[] parent, char[] who, int[] price, int bar) {
        boolean[] win = new boolean[n + 1], open = new boolean[n + 1];
        int[] need = new int[n + 1], totalNeed = new int[n + 1], least = new int[n + 1];
        int[] lost = new int[n + 1], cost = new int[n + 1];
        Arrays.fill(least, n + 1);
        int total = 0;
        for (int v = n; v >= 1; v--) {
            if (who[v - 1] == 'M') {
                win[v] = price[v] >= bar;
                need[v] = 1;
                if (win[v]) total++;
            } else if (who[v - 1] == 'H') {
                win[v] = lost[v] == 0;
                need[v] = totalNeed[v];
            } else {
                need[v] = least[v];
                win[v] = least[v] <= n;
            }
            if (v == 1) continue;
            int p = parent[v];
            if (win[v]) {
                totalNeed[p] += need[v];
                least[p] = Math.min(least[p], need[v]);
            } else {
                lost[p]++;
            }
        }
        if (win[1]) return true;
        open[1] = true;
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            if (!open[p] || win[v] || (who[p - 1] == 'H' && lost[p] > 1)) continue;
            int c = cost[p] + (who[p - 1] == 'H' ? totalNeed[p] : 0);
            open[v] = true; cost[v] = c;  // viz: reach
            if (who[v - 1] == 'M' && c < total) return true;
        }
        return false;
    }

    // parent and price are used from index 1; who.charAt(i - 1) is the letter of point i.
    static int bestPrice(int n, int[] parent, String who, int[] price) {
        char[] kind = who.toCharArray();
        int docks = 0;
        for (int v = 1; v <= n; v++) if (kind[v - 1] == 'M') docks++;
        int[] values = new int[docks];
        int at = 0;
        for (int v = 1; v <= n; v++) if (kind[v - 1] == 'M') values[at++] = price[v];
        Arrays.sort(values);
        int lo = 0, hi = docks - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (possible(n, parent, kind, price, values[mid]))  // viz: try
                lo = mid;
            else
                hi = mid - 1;
        }
        return values[lo];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        String who = in.next();
        int[] price = new int[n + 1];
        for (int i = 1; i <= n; i++) price[i] = in.nextInt();
        System.out.println(bestPrice(n, parent, who, price));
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
