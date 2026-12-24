import java.io.*;
import java.util.*;

public class Main {
    static class PrizeLine {
        private final int k;
        private final PriorityQueue<Integer> best = new PriorityQueue<>();
        PrizeLine(int k) { this.k = k; }
        int add(int p) {
            best.add(p);
            if (best.size() > k) best.poll();
            return best.size() == k ? best.peek() : -1;  // viz: add
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int q = in.nextInt();
        PrizeLine contest = new PrizeLine(k);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) out.append(contest.add(in.nextInt())).append('\n');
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
