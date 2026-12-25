import java.io.*;
import java.util.*;

public class Main {
    // due[i] and price[i] belong to order i (0-based). Return the n answers.
    static int[] lowestPrices(int n, int[] due, int[] price) {
        int[] day = new int[n];
        long[] order = new long[n];
        for (int i = 0; i < n; i++) {
            day[i] = Math.min(due[i], n);
            order[i] = (long) price[i] * 1000000L + i;
        }
        Arrays.sort(order);
        int[] free = new int[n + 1];
        for (int t = 0; t <= n; t++) free[t] = t;
        boolean[] chosen = new boolean[n];
        for (int k = n - 1; k >= 0; k--) {
            int i = (int) (order[k] % 1000000L);
            int x = day[i];
            while (free[x] != x) {
                free[x] = free[free[x]];
                x = free[x];
            }
            if (x > 0) {
                chosen[i] = true;
                free[x] = x - 1;
            }
        }
        int[] count = new int[n + 2], least = new int[n + 2], full = new int[n + 2], dearest = new int[n + 2];
        Arrays.fill(least, 1000000000);
        Arrays.fill(full, n + 1);
        for (int i = 0; i < n; i++) {
            if (!chosen[i]) continue;
            count[day[i]]++;
            least[day[i]] = Math.min(least[day[i]], price[i]);
        }
        for (int t = 1; t <= n; t++) {
            count[t] += count[t - 1];
            least[t] = Math.min(least[t], least[t - 1]);
        }
        for (int t = n; t >= 1; t--) full[t] = count[t] == t ? t : full[t + 1];
        for (int i = 0; i < n; i++) {
            if (chosen[i]) continue;
            int f = full[day[i]];
            dearest[f] = Math.max(dearest[f], price[i]);
        }
        for (int t = n; t >= 1; t--) dearest[t] = Math.max(dearest[t], dearest[t + 1]);
        int[] result = new int[n];
        for (int i = 0; i < n; i++) {
            result[i] = chosen[i] ? dearest[day[i]] : least[full[day[i]]];  // viz: ask
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] due = new int[n], price = new int[n];
        for (int i = 0; i < n; i++) {
            due[i] = in.nextInt();
            price[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : lowestPrices(n, due, price)) out.append(x).append(' ');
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
