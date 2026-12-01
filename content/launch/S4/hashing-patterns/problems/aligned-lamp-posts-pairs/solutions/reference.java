import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Count then add: post j pairs with every earlier post on its x line and on its y line.
        // An earlier post at the very same spot is on both lines, so it was added twice: take it
        // out twice, because 2 entries for 1 spot are the same post, not a pair.
        HashMap<Integer, Integer> cx = new HashMap<>(), cy = new HashMap<>();
        HashMap<Long, Integer> cxy = new HashMap<>();
        final long OFF = 1000000000L, SPAN = 2000000001L;
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            int x = in.nextInt(), y = in.nextInt();
            long spot = (x + OFF) * SPAN + (y + OFF);  // 1 number per (x, y), below 4.1 * 10^18
            int onx = cx.getOrDefault(x, 0), ony = cy.getOrDefault(y, 0);
            int same = cxy.getOrDefault(spot, 0);
            pairs += (long) onx + ony - 2L * same;  // viz: pairs
            cx.put(x, onx + 1);
            cy.put(y, ony + 1);
            cxy.put(spot, same + 1);  // viz: store
        }
        System.out.println(pairs);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
