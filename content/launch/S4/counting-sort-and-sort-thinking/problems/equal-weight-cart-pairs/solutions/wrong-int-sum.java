import java.io.*;
import java.util.*;

// Mistake: keeps the cart totals in an int. Each weight fits (up to 2 * 10^9), but the sum of
// 2 heavy parcels passes 2^31 - 1 and wraps around to a negative number, which is printed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = 2 * n;
        int[] w = new int[m];
        for (int i = 0; i < m; i++) w[i] = in.nextInt();
        Arrays.sort(w);
        int target = w[0] + w[m - 1];
        boolean ok = true;
        for (int i = 0; i < n; i++) {
            if (w[i] + w[m - 1 - i] != target) {
                ok = false;
                break;
            }
        }
        System.out.println(ok ? "YES " + target : "NO");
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
