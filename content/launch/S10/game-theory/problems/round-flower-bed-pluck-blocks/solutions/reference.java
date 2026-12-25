import java.io.*;
import java.util.*;

public class Main {
    // ring has '.' and '#'. Return the number of winning (first pot, length) moves.
    static int countWinningMoves(String ring, int[] sizes) {
        int n = ring.length();
        int[] g = new int[n + 1];
        boolean[] seen = new boolean[4096];
        for (int length = 1; length <= n; length++) {
            java.util.Arrays.fill(seen, false);
            for (int s : sizes)
                for (int i = 0; i + s <= length; i++) seen[g[i] ^ g[length - s - i]] = true;
            int value = 0;
            while (seen[value]) value++;
            g[length] = value;  // viz: length
        }
        int cut = ring.indexOf('#');
        if (cut < 0) {
            int zero = 0;
            for (int s : sizes) if (g[n - s] == 0) zero++;
            return n * zero;
        }
        int[] runs = new int[n];
        int size = 0, run = 0, total = 0;
        for (int i = 1; i <= n; i++) {
            if (ring.charAt((cut + i) % n) == '.') {
                run++;
            } else if (run > 0) {
                runs[size++] = run;
                total ^= g[run];
                run = 0;
            }
        }
        int cnt = 0;
        for (int r = 0; r < size; r++) {
            int length = runs[r], rest = total ^ g[length];
            for (int s : sizes)
                for (int i = 0; i + s <= length; i++) if ((g[i] ^ g[length - s - i]) == rest) cnt++;
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] sizes = new int[in.nextInt()];
        for (int i = 0; i < sizes.length; i++) sizes[i] = in.nextInt();
        System.out.println(countWinningMoves(in.next(), sizes));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
