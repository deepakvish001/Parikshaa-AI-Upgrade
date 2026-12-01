import java.io.*;
import java.util.*;

// Bug: x and y are int, so x * 1000000001 + y is computed in int arithmetic and wraps around
// before it is stored in the long key. Different pegs can then share a key, and a missing
// corner "is found" because a different peg has the same wrapped key.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] xs = new int[n], ys = new int[n];
        for (int p = 0; p < n; p++) {
            xs[p] = in.nextInt();
            ys[p] = in.nextInt();
        }
        HashSet<Long> have = new HashSet<>();
        for (int p = 0; p < n; p++) {
            long key = xs[p] * 1000000001 + ys[p];
            have.add(key);
        }
        long ans = 0;
        for (int p = 0; p < n; p++) {
            for (int q = 0; q < n; q++) {
                int x1 = xs[p], y1 = ys[p], x2 = xs[q], y2 = ys[q];
                if (x2 > x1 && y2 > y1) {
                    long k1 = x1 * 1000000001 + y2;
                    long k2 = x2 * 1000000001 + y1;
                    if (have.contains(k1) && have.contains(k2)) ans++;
                }
            }
        }
        System.out.println(ans);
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
