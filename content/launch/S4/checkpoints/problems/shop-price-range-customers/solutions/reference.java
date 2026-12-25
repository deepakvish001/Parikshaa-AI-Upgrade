import java.io.*;
import java.util.*;

public class Main {
    static int firstAtLeast(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // asks[i] = {low, high}. Return one count for each.
    static int[] countInRange(int[] price, int[][] asks) {
        int[] ordered = price.clone();
        Arrays.sort(ordered);
        int[] answers = new int[asks.length];
        for (int i = 0; i < asks.length; i++) {
            int start = firstAtLeast(ordered, asks[i][0]);
            answers[i] = firstAtLeast(ordered, asks[i][1] + 1) - start;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] price = new int[n];
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        int[][] asks = new int[q][2];
        for (int i = 0; i < q; i++) {
            asks[i][0] = in.nextInt();
            asks[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : countInRange(price, asks)) out.append(x).append('\n');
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
