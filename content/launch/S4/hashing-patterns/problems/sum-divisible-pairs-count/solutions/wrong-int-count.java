import java.io.*;
import java.util.*;

// Mistake: the pair count is an int. With 2 * 10^5 players and k = 1 every pair counts, about
// 2 * 10^10, and the int wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>();
        int pairs = 0;
        for (int j = 0; j < n; j++) {
            long r = Math.floorMod(in.nextLong(), k);
            long need = (k - r) % k;
            pairs += cnt.getOrDefault(need, 0);
            cnt.merge(r, 1, Integer::sum);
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
