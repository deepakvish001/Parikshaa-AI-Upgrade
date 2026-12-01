import java.io.*;
import java.util.*;

// Mistake: keeps the running total in an int. Totals reach 2 * 10^14, so the int wraps around
// (modulo 2^32), and 2 different totals that differ by a multiple of 2^32 look equal: a stretch
// whose real sum is 4294967296 is counted as a zero stretch.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int pre = 0;
        int best = 0;
        for (int i = 0; i < n; i++) {
            pre += in.nextInt();
            Integer at = first.get(pre);
            if (at != null) {
                best = Math.max(best, i - at);
            } else {
                first.put(pre, i);
            }
        }
        System.out.println(best);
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
}
