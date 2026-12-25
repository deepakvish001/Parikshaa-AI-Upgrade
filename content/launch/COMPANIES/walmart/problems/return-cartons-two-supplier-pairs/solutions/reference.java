import java.io.*;
import java.util.*;

public class Main {
    static long mergeablePairs(int n, int k, int[] units, int[] supplier) {
        HashMap<Integer, Integer> byRest = new HashMap<>();
        HashMap<Long, Integer> byBoth = new HashMap<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            int rest = units[i] % k;
            int need = (k - rest) % k;
            total += byRest.getOrDefault(need, 0) - byBoth.getOrDefault(need * 101L + supplier[i], 0);  // viz: count
            byRest.merge(rest, 1, Integer::sum);
            byBoth.merge(rest * 101L + supplier[i], 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] units = new int[n];
        int[] supplier = new int[n];
        for (int i = 0; i < n; i++) units[i] = in.nextInt();
        for (int i = 0; i < n; i++) supplier[i] = in.nextInt();
        System.out.println(mergeablePairs(n, k, units, supplier));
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
