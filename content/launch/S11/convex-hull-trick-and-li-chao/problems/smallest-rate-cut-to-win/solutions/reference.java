import java.io.*;
import java.util.*;

public class Main {
    static long[] rateCuts(int n, long H, long[] fee, long[] rate) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> rate[a] != rate[b] ? Long.compare(rate[b], rate[a]) : Long.compare(fee[a], fee[b]));
        long[] fees = new long[n], rates = new long[n], starts = new long[n];
        int size = 0;
        for (int i : order) {
            long f = fee[i], r = rate[i];
            if (size > 0 && rates[size - 1] == r) continue;
            long cross = 1;
            while (size > 0) {
                long gap = f - fees[size - 1], fall = rates[size - 1] - r;
                cross = gap > 0 ? (gap + fall - 1) / fall : 1;
                if (cross > starts[size - 1]) break;
                size--;
                cross = 1;
            }
            if (cross <= H) {
                fees[size] = f;
                rates[size] = r;
                starts[size] = cross;
                size++;
            }
        }
        long[] out = new long[n];
        for (int i = 0; i < n; i++) {
            long mine = fee[i];
            int at = 0, end = size;
            while (at < end) {
                int mid = (at + end) / 2;
                if (fees[mid] < mine) at = mid + 1;
                else end = mid;
            }
            int k = at < size ? at : size - 1;
            long h = at < size ? starts[at] : H;
            long best = Math.floorDiv(fees[k] + rates[k] * h - mine, h);
            if (at > 0) {
                h = at < size ? starts[at] - 1 : H;
                best = Math.max(best, Math.floorDiv(fees[at - 1] + rates[at - 1] * h - mine, h));
            }
            long cut = Math.max(0, rate[i] - best);
            out[i] = cut <= rate[i] ? cut : -1;  // viz: cut
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long H = in.nextLong();
        long[] fee = new long[n], rate = new long[n];
        for (int i = 0; i < n; i++) {
            fee[i] = in.nextLong();
            rate[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long v : rateCuts(n, H, fee, rate)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
