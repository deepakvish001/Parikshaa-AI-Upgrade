import java.io.*;
import java.util.*;

public class Main {
    static class GymGate {
        private final int window;
        private final ArrayDeque<int[]> groups = new ArrayDeque<>();
        private long total = 0;

        GymGate(int window) {
            this.window = window;
        }

        void enter(int t, int people) {
            groups.addLast(new int[] {t, people});
            total += people;  // viz: enter
        }

        long recent(int t) {
            while (!groups.isEmpty() && groups.peekFirst()[0] <= t - window) total -= groups.pollFirst()[1];
            return total;  // viz: recent
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int window = in.nextInt();
        int q = in.nextInt();
        GymGate gate = new GymGate(window);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            int t = in.nextInt();
            if (kind.equals("E")) gate.enter(t, in.nextInt());
            else out.append(gate.recent(t)).append('\n');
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
