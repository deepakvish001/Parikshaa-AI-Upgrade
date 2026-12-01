import java.io.*;
import java.util.*;

public class Main {
    // Bug: overwrites the index of a remainder every time it is seen, so the map keeps the LAST
    // index. i - last is the SHORTEST matching stretch ending at i, not the longest.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 0);
        long pre = 0;
        int best = 0;
        for (int i = 1; i <= n; i++) {
            pre += in.nextLong();
            long rem = Math.floorMod(pre, k);
            Integer j = seen.get(rem);
            if (j != null) best = Math.max(best, i - j);
            seen.put(rem, i);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
