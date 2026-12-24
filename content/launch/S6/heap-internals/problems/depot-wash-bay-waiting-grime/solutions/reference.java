import java.io.*;
import java.util.*;

public class Main {
    // Return the bus taken at every event with g = 0 (0 if none waits).
    static List<Integer> washOrder(int[] t, int[] g) {
        PriorityQueue<int[]> waiting = new PriorityQueue<>(
                (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int buses = 0;
        List<Integer> washed = new ArrayList<>();
        for (int i = 0; i < t.length; i++) {
            if (g[i] > 0) {
                waiting.add(new int[] {t[i] - g[i], ++buses});  // viz: in
            } else if (!waiting.isEmpty()) {
                washed.add(waiting.poll()[1]);  // viz: wash
            } else {
                washed.add(0);  // viz: none
            }
        }
        return washed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] t = new int[q], g = new int[q];
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            g[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int bus : washOrder(t, g)) out.append(bus).append(' ');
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
