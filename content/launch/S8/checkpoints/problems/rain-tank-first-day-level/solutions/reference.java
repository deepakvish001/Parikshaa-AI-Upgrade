import java.io.*;
import java.util.*;

public class Main {
    static int[] firstDays(int[] change, int[] asks) {
        int n = change.length;
        int[] peak = new int[n];
        int balance = 0, best = 0;
        for (int i = 0; i < n; i++) {
            balance += change[i];
            best = Math.max(best, balance);
            peak[i] = best;  // viz: day
        }
        int[] out = new int[asks.length];
        for (int i = 0; i < asks.length; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (peak[mid] < asks[i]) lo = mid + 1;
                else hi = mid;
            }
            out[i] = lo < n ? lo + 1 : -1;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] change = new int[n], asks = new int[q];
        for (int i = 0; i < n; i++) change[i] = in.nextInt();
        for (int i = 0; i < q; i++) asks[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int v : firstDays(change, asks)) text.append(text.length() > 0 ? " " : "").append(v);
        System.out.println(text);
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
