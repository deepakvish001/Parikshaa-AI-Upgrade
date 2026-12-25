import java.io.*;
import java.util.*;

public class Main {
    static long flipSecond(long x, long[] periods) {
        final long LIMIT = 8000000000000000000L;
        HashMap<Long, Long> weight = new HashMap<>();
        for (long p : periods) {
            List<long[]> extra = new ArrayList<>();
            extra.add(new long[] {p, 1});
            for (Map.Entry<Long, Long> e : weight.entrySet()) {
                long value = e.getKey(), a = value, b = p;
                while (b != 0) {
                    long r = a % b;
                    a = b;
                    b = r;
                }
                long q = p / a;
                if (value <= LIMIT / q) extra.add(new long[] {value * q, -2 * e.getValue()});
            }
            for (long[] term : extra) weight.merge(term[0], term[1], Long::sum);  // viz: bell
        }
        long[] values = new long[weight.size()], weights = new long[weight.size()];
        int size = 0;
        for (Map.Entry<Long, Long> e : weight.entrySet()) {
            values[size] = e.getKey();
            weights[size++] = e.getValue();
        }
        long low = 0, high = LIMIT;
        if (changes(values, weights, LIMIT) < x) return -1;
        while (high - low > 1) {
            long mid = low + (high - low) / 2;
            if (changes(values, weights, mid) >= x) high = mid;
            else low = mid;
        }
        return high;
    }

    static long changes(long[] values, long[] weights, long t) {
        long sum = 0;
        for (int i = 0; i < values.length; i++) sum += weights[i] * (t / values[i]);
        return sum;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long x = in.nextLong();
        long[] periods = new long[k];
        for (int i = 0; i < k; i++) periods[i] = in.nextLong();
        System.out.println(flipSecond(x, periods));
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
