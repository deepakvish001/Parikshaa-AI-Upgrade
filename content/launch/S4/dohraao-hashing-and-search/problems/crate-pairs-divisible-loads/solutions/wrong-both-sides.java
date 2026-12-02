import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>();
        for (int i = 0; i < n; i++) cnt.merge(in.nextLong() % k, 1, Integer::sum);
        long pairs = 0;
        for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
            long r = e.getKey(), s = (k - r) % k;
            int c = e.getValue();
            if (r == s) pairs += c / 2;
            // Mistake: no "r < s" check, so the groups r and k - r are matched twice, once from each side
            else pairs += Math.min(c, cnt.getOrDefault(s, 0));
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
