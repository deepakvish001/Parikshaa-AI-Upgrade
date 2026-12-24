import java.io.*;
import java.util.*;

public class Main {
    // orders holds {s, e}. Return how many of them can be made with m lenses a day.
    static int mostOrders(int[][] orders, int m) {
        Arrays.sort(orders, (x, y) -> Integer.compare(x[0], y[0]));
        PriorityQueue<Integer> waiting = new PriorityQueue<>();
        int made = 0, day = 0, i = 0;
        while (i < orders.length || !waiting.isEmpty()) {
            if (waiting.isEmpty()) day = orders[i][0];
            while (i < orders.length && orders[i][0] <= day) waiting.add(orders[i++][1]);
            int slots = m;
            while (!waiting.isEmpty() && slots > 0) {
                int last = waiting.poll();
                if (last >= day) {
                    made++;  // viz: make
                    slots--;
                }
            }
            day++;
        }
        return made;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] orders = new int[n][2];
        for (int i = 0; i < n; i++) {
            orders[i][0] = in.nextInt();
            orders[i][1] = in.nextInt();
        }
        System.out.println(mostOrders(orders, m));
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
