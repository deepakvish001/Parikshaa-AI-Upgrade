import java.io.*;
import java.util.*;

// Wrong: frees an oven only when its order ended BEFORE l (end < l). An order that ends at minute 30
// leaves its oven free for an order that starts at minute 30, so this turns away orders that fit.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[][] orders = new int[n][2];
            for (int i = 0; i < n; i++) {
                orders[i][0] = in.nextInt();
                orders[i][1] = in.nextInt();
            }
            Arrays.sort(orders, (a, b) -> Integer.compare(a[0], b[0]));
            PriorityQueue<Integer> busy = new PriorityQueue<>();
            int away = 0;
            for (int[] o : orders) {
                while (!busy.isEmpty() && busy.peek() < o[0]) busy.poll();
                if (busy.size() < k) busy.add(o[1]);
                else away++;
            }
            out.append(away).append('\n');
        }
        System.out.print(out);
    }
}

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
