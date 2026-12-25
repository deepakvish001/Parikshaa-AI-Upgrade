import java.io.*;
import java.util.*;

public class Main {
    static long countCalm(int n, int d, int[] w) {
        TreeMap<Integer, Integer> window = new TreeMap<>();
        long total = 0;
        int left = 0, size = 0;
        for (int right = 0; right < n; right++) {
            window.merge(w[right], 1, Integer::sum);
            size++;
            while (size > 2) {
                int low = window.firstKey(), high = window.lastKey();
                int secondLow = window.get(low) > 1 ? low : window.higherKey(low);
                int secondHigh = window.get(high) > 1 ? high : window.lowerKey(high);
                if (secondHigh - low <= d || high - secondLow <= d) break;
                if (window.merge(w[left], -1, Integer::sum) == 0) window.remove(w[left]);  // viz: drop
                left++;
                size--;
            }
            total += right - left + 1;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(countCalm(n, d, w));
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
