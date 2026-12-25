import java.io.*;
import java.util.*;

public class Main {
    static int firstTake(int n, int[] sizes) {
        int[] one = new int[n + 1];
        int[] two = new int[n + 1];
        for (int r = 1; r <= n; r++) {
            for (int x : sizes) {
                if (x > r) break;
                int a = one[r - x], b = two[r - x];
                if (a == 0 || (b == 0 && a == x)) {
                    if (one[r] == 0) one[r] = x;  // viz: win
                    else { two[r] = x; break; }
                }
            }
        }
        return one[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] sizes = new int[m];
        for (int i = 0; i < m; i++) sizes[i] = in.nextInt();
        System.out.println(firstTake(n, sizes));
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
