import java.io.*;
import java.util.*;

public class Main {
    static long minutes(long[] ordered, long[] plain, long[] square, long r) {
        int n = ordered.length, low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (ordered[mid] <= r) low = mid + 1;
            else high = mid;
        }
        return square[low] + r * (plain[n] - plain[low]) - (n - low) * (r * (r - 1) / 2);
    }
    // s[i] is the strength of crane i + 1, t[j] a minute. Return the q leaders, -1 after the flight.
    static int[] leaders(int n, int q, long[] s, long[] t) {
        long[] ordered = s.clone(), plain = new long[n + 1], square = new long[n + 1];
        Arrays.sort(ordered);
        for (int i = 0; i < n; i++) {
            plain[i + 1] = plain[i] + ordered[i];
            square[i + 1] = square[i] + ordered[i] * (ordered[i] + 1) / 2;
        }
        int[] out = new int[q];
        Arrays.fill(out, -1);
        List<long[]> asks = new ArrayList<>();
        for (int j = 0; j < q; j++) {
            if (t[j] > square[n]) continue;
            long low = 1, high = ordered[n - 1];
            while (low < high) {
                long mid = (low + high) / 2;
                if (minutes(ordered, plain, square, mid) >= t[j]) high = mid;
                else low = mid + 1;
            }
            asks.add(new long[] {low, t[j] - minutes(ordered, plain, square, low - 1), j});
        }
        asks.sort((a, b) -> Long.compare(a[0], b[0]));
        long[] num = new long[n + 1], total = new long[n + 1];
        long[][] weakest = new long[n][];
        for (int i = 0; i < n; i++) {
            for (int k = i + 1; k <= n; k += k & -k) {
                num[k]++;
                total[k] += s[i];
            }
            weakest[i] = new long[] {s[i], i};
        }
        Arrays.sort(weakest, (a, b) -> Long.compare(a[0], b[0]));
        int removed = 0, top = Integer.highestOneBit(n);
        for (long[] ask : asks) {
            long r = ask[0], rest = ask[1];
            while (weakest[removed][0] < r) {
                for (int k = (int) weakest[removed][1] + 1; k <= n; k += k & -k) {
                    num[k]--;
                    total[k] -= weakest[removed][0];
                }
                removed++;
            }
            int pos = 0;
            for (int step = top; step > 0; step >>= 1) {
                if (pos + step > n) continue;
                long here = total[pos + step] - num[pos + step] * (r - 1);
                if (here < rest) {
                    pos += step;
                    rest -= here;
                }
            }
            out[(int) ask[2]] = pos + 1;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] s = new long[n], t = new long[q];
        for (int i = 0; i < n; i++) s[i] = in.nextLong();
        for (int j = 0; j < q; j++) t[j] = in.nextLong();
        int[] out = leaders(n, q, s, t);
        StringBuilder text = new StringBuilder();
        for (int j = 0; j < q; j++) text.append(j > 0 ? " " : "").append(out[j]);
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
