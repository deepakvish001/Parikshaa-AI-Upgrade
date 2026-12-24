import java.io.*;
import java.util.*;

public class Main {
    static class RecentAverage {
        private final int k;
        private final ArrayDeque<Integer> times = new ArrayDeque<>();
        private long total = 0;
        RecentAverage(int k) { this.k = k; }
        long add(int t) {
            times.addLast(t);
            total += t;
            if (times.size() > k) total -= times.pollFirst();
            return total / times.size();  // viz: add
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int q = in.nextInt();
        RecentAverage rider = new RecentAverage(k);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) out.append(rider.add(in.nextInt())).append('\n');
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
