import java.io.*;
import java.util.*;

// Wrong: counts pairs of cards, not pairs of numbers. Every earlier card with the partner number
// adds 1, so 3 cards of 1 and 2 cards of 5 give 6 jodis for T = 6 instead of 1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>();
        long jodis = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            jodis += cnt.getOrDefault(t - x, 0);
            cnt.merge(x, 1, Integer::sum);
        }
        System.out.println(jodis);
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
