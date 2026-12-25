import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of a * b over all dishes. Dishes not listed are 0.
    static long sparseDot(int[] aDish, int[] aValue, int[] bDish, int[] bValue) {
        if (aDish.length > bDish.length) return sparseDot(bDish, bValue, aDish, aValue);
        java.util.HashMap<Integer, Integer> other = new java.util.HashMap<>();
        for (int i = 0; i < bDish.length; i++) other.put(bDish[i], bValue[i]);
        long total = 0;
        for (int i = 0; i < aDish.length; i++) {
            Integer found = other.get(aDish[i]);
            if (found != null) total += (long) aValue[i] * found;  // viz: look
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int p = in.nextInt(), q = in.nextInt();
        int[] aDish = new int[p], aValue = new int[p], bDish = new int[q], bValue = new int[q];
        for (int i = 0; i < p; i++) { aDish[i] = in.nextInt(); aValue[i] = in.nextInt(); }
        for (int i = 0; i < q; i++) { bDish[i] = in.nextInt(); bValue[i] = in.nextInt(); }
        System.out.println(sparseDot(aDish, aValue, bDish, bValue));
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
