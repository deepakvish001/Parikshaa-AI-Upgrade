import java.io.*;
import java.util.*;

class Monitor {
    private final int w;
    private final ArrayDeque<int[]> high = new ArrayDeque<>();
    private final ArrayDeque<int[]> low = new ArrayDeque<>();

    Monitor(int w) {
        this.w = w;
    }

    long add(int t, int v) {
        while (!high.isEmpty() && high.peekLast()[1] <= v) high.pollLast();
        while (!low.isEmpty() && low.peekLast()[1] >= v) low.pollLast();
        high.offerLast(new int[] {t, v});
        low.offerLast(new int[] {t, v});
        while (high.peekFirst()[0] <= t - w) high.pollFirst();
        while (low.peekFirst()[0] <= t - w) low.pollFirst();
        return (long) high.peekFirst()[1] - low.peekFirst()[1];
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Monitor monitor = new Monitor(in.nextInt());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int t = in.nextInt();
            out.append(monitor.add(t, in.nextInt())).append('\n');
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
