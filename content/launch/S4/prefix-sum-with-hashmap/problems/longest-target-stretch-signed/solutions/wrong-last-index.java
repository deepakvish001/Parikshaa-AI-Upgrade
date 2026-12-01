import java.io.*;
import java.util.*;

// Mistake: first.put(pre, i) on every day, so the map keeps the LAST index of each total.
// The matching start is then as late as possible, and the longest stretch is missed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> first = new HashMap<>();
        first.put(0L, -1);
        long pre = 0;
        int best = 0;
        for (int i = 0; i < n; i++) {
            pre += in.nextLong();
            Integer j = first.get(pre - k);
            if (j != null) best = Math.max(best, i - j);
            first.put(pre, i);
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
