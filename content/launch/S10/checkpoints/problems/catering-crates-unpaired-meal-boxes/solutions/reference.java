import java.io.*;
import java.util.*;

public class Main {
    // dish[i] is the dish in box i. Return the sum of the lone counts of all blocks.
    static long loneTotal(int[] dish) {
        int n = dish.length;
        HashMap<Integer, Integer> since = new HashMap<>();
        HashMap<Integer, Long> odd = new HashMap<>();
        for (int i = 1; i <= n; i++) {
            int d = dish[i - 1];
            Integer from = since.remove(d);
            if (from != null) {  // viz: box
                odd.merge(d, (long) (i - from), Long::sum);
            } else {
                since.put(d, i);
            }
        }
        for (var e : since.entrySet()) odd.merge(e.getKey(), (long) (n + 1 - e.getValue()), Long::sum);
        long total = 0;
        for (long k : odd.values()) total += k * (n + 1 - k);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] dish = new int[n];
        for (int i = 0; i < n; i++) dish[i] = in.nextInt();
        System.out.println(loneTotal(dish));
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
