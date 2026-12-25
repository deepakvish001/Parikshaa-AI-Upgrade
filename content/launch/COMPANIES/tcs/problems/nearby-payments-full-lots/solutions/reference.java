import java.io.*;
import java.util.*;

public class Main {
    static long countPairs(int n, int w, int d, int[] amount) {
        int[] seen = new int[d];
        long total = 0;
        for (int j = 0; j < n; j++) {
            if (j > w) seen[amount[j - w - 1] % d]--;
            int r = amount[j] % d;
            int need = (d - r) % d;
            total += seen[need];  // viz: pay
            seen[r]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), d = in.nextInt();
        int[] amount = new int[n];
        for (int i = 0; i < n; i++) amount[i] = in.nextInt();
        System.out.println(countPairs(n, w, d, amount));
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
