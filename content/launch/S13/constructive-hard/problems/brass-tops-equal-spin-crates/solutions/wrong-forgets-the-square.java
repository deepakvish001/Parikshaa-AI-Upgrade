import java.io.*;
import java.util.*;

public class Main {
    // Return k crates with 2k weights each.
    static int[][] equalCrates(int k, int a, int d) {
        int[][] crates = new int[k][2 * k];
        int[] used = new int[k];
        int weight = a;
        for (int half = 0; half < 2; half++) {
            for (int i = 0; i < k; i++) {
                for (int j = 0; j < k; j++) {
                    int crate = k > 2 ? ((half * k + i) % 2 == 0 ? j : k - 1 - j) : (i + (half == 0 ? j : k - 1 - j)) % k;
                    crates[crate][used[crate]++] = weight;  // viz: top
                    weight += d;
                }
            }
        }
        return crates;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), a = in.nextInt(), d = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] crate : equalCrates(k, a, d)) {
            for (int i = 0; i < crate.length; i++) out.append(i > 0 ? " " : "").append(crate[i]);
            out.append('\n');
        }
        System.out.print(out);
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
