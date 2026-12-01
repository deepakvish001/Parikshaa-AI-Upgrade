import java.io.*;
import java.util.*;

// Mistake: keeps the total in an int. With 2 * 10^5 posts the answer passes 2^31 - 1 and wraps.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> cx = new HashMap<>(), cy = new HashMap<>();
        HashMap<Long, Integer> cxy = new HashMap<>();
        int pairs = 0;
        for (int j = 0; j < n; j++) {
            int x = in.nextInt(), y = in.nextInt();
            long spot = (x + 1000000000L) * 2000000001L + (y + 1000000000L);
            int same = cxy.getOrDefault(spot, 0);
            pairs += cx.getOrDefault(x, 0) + cy.getOrDefault(y, 0) - 2 * same;
            cx.merge(x, 1, Integer::sum);
            cy.merge(y, 1, Integer::sum);
            cxy.put(spot, same + 1);
        }
        System.out.println(pairs);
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
