import java.io.*;
import java.util.*;

// Tempting: the totals in int. 3 balances of 10^9 already pass 2^31 - 1, the totals wrap
// around, and d comes out wrong: the program prints -1 or a pair that does not balance.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        int sa = 0, sb = 0;
        for (int i = 0; i < n; i++) { a[i] = in.nextInt(); sa += a[i]; }
        for (int j = 0; j < m; j++) { b[j] = in.nextInt(); sb += b[j]; }
        int diff = sa - sb;
        String ans = "-1";
        if (diff % 2 == 0) {
            int d = diff / 2;
            HashMap<Integer, Integer> first = new HashMap<>();
            for (int j = 0; j < m; j++) if (!first.containsKey(b[j])) first.put(b[j], j + 1);
            for (int i = 0; i < n; i++) {
                Integer j = first.get(a[i] - d);
                if (j != null) { ans = (i + 1) + " " + j; break; }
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
