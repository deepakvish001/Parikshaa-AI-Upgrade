import java.io.*;
import java.util.*;

public class Main {
    static class HintLimit {
        private final int k, window;
        private final HashMap<Integer, ArrayDeque<Integer>> given = new HashMap<>();

        HintLimit(int k, int window) {
            this.k = k;
            this.window = window;
        }

        int tap(int player, int t) {
            ArrayDeque<Integer> times = given.computeIfAbsent(player, p -> new ArrayDeque<>());
            while (!times.isEmpty() && times.peekFirst() <= t - window) times.pollFirst();
            int ok = 0;
            if (times.size() < k) {
                times.addLast(t);
                ok = 1;
            }
            return ok;  // viz: tap
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int window = in.nextInt();
        int q = in.nextInt();
        HintLimit limit = new HintLimit(k, window);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int player = in.nextInt();
            out.append(limit.tap(player, in.nextInt())).append('\n');
        }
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
