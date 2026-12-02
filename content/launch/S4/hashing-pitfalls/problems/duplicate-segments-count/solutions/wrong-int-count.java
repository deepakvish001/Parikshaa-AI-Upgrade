import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> cnt = new HashMap<>();
        // BUG: the number of pairs can reach n * (n - 1) / 2, about 5 * 10^9, but it is kept in an int.
        // Past 2147483647 it wraps around to a negative number.
        int pairs = 0;
        for (int i = 0; i < n; i++) {
            long x1 = in.nextLong(), y1 = in.nextLong(), x2 = in.nextLong(), y2 = in.nextLong();
            if (x2 < x1 || (x2 == x1 && y2 < y1)) {
                long t = x1; x1 = x2; x2 = t;
                t = y1; y1 = y2; y2 = t;
            }
            String key = x1 + "," + y1 + "," + x2 + "," + y2;
            int c = cnt.getOrDefault(key, 0);
            pairs += c;
            cnt.put(key, c + 1);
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
