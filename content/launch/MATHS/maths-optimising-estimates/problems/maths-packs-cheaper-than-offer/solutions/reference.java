import java.io.*;
import java.util.*;

public class Main {
    // pack i: price[i] rupees for gram[i] grams; offer k: x[k] rupees for y[k] grams. Return {lower, equal} per offer.
    static int[][] countCheaper(int n, int q, long[] price, long[] gram, long[] x, long[] y) {
        long[][] packs = new long[n][];
        for (int i = 0; i < n; i++) packs[i] = new long[] {price[i], gram[i]};
        Arrays.sort(packs, (a, b) -> Long.compare(a[0] * b[1], b[0] * a[1]));
        int[][] result = new int[q][2];
        for (int k = 0; k < q; k++) {
            int start = first(packs, x[k], y[k], 0);
            int stop = first(packs, x[k], y[k], 1);
            result[k] = new int[] {start, stop - start};  // viz: offer
        }
        return result;
    }

    static int first(long[][] packs, long money, long weight, long limit) {
        int low = 0, high = packs.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (packs[mid][0] * weight - money * packs[mid][1] < limit)
                low = mid + 1;
            else
                high = mid;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] price = new long[n];
        long[] gram = new long[n];
        long[] x = new long[q];
        long[] y = new long[q];
        for (int i = 0; i < n; i++) {
            price[i] = in.nextLong();
            gram[i] = in.nextLong();
        }
        for (int k = 0; k < q; k++) {
            x[k] = in.nextLong();
            y[k] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int[] pair : countCheaper(n, q, price, gram, x, y)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
