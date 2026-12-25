import java.io.*;
import java.util.*;

public class Main {
    static HashSet<Long> edges = new HashSet<>();
    static long used = 0, limit = 0;

    static boolean ask(int a, int b) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return edges.contains(a * 100000L + b);
    }

    static int findKingpin(int n) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        for (int i = 0; i < m; i++) {
            long a = in.nextInt();
            edges.add(a * 100000L + in.nextInt());
        }
        int L = 0;
        while ((2 << L) <= n) L++;
        limit = 3L * (n - 1) - L;
        System.out.println(findKingpin(n));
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
