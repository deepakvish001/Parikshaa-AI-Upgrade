import java.io.*;
import java.util.*;

// Mistake: map.put overwrites, so the map keeps the LAST position of each weight. When the
// partner weight occurs 2 or more times before j, it prints a later i instead of the first.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        HashMap<Long, Integer> seen = new HashMap<>();
        for (int j = 1; j <= n; j++) {
            long x = in.nextLong();
            Integer i = seen.get(t - x);
            if (i != null) {
                System.out.println(i + " " + j);
                return;
            }
            seen.put(x, j);
        }
        System.out.println(-1);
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
