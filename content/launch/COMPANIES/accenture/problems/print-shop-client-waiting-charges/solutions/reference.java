import java.io.*;
import java.util.*;

public class Main {
    // rate[1..n]; file j belongs to client[j] and takes minutes[j]. Return the total and fill order.
    static long pressOrder(int n, int s, int[] rate, int[] client, int[] minutes, Integer[] order) {
        long[] need = new long[n + 1];
        java.util.Arrays.fill(need, s);
        for (int j = 0; j < client.length; j++) need[client[j]] += minutes[j];  // viz: file
        for (int i = 0; i < n; i++) order[i] = i + 1;
        java.util.Arrays.sort(order, (a, b) -> {
            int cmp = Long.compare(need[a] * rate[b], need[b] * rate[a]);
            return cmp != 0 ? cmp : Integer.compare(a, b);
        });
        long clock = 0, total = 0;
        for (int c : order) {
            clock += need[c];
            total += rate[c] * clock;  // viz: pay
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[] rate = new int[n + 1];
        for (int i = 1; i <= n; i++) rate[i] = in.nextInt();
        int[] client = new int[m], minutes = new int[m];
        for (int j = 0; j < m; j++) {
            client[j] = in.nextInt();
            minutes[j] = in.nextInt();
        }
        Integer[] order = new Integer[n];
        System.out.println(pressOrder(n, s, rate, client, minutes, order));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(out);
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
