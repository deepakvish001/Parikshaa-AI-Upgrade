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
        int[] line = new int[2 * n];
        int tail = 0, head = 0;
        for (int i = 1; i <= n; i++) line[tail++] = i;
        int[] outBy = new int[n + 1];
        boolean[] knew = new boolean[n + 1];
        while (tail - head > 1) {
            int a = line[head++];
            int b = line[head++];
            int w = a, lost = b;
            if (ask(a, b)) {
                w = b;
                lost = a;
                knew[lost] = true;
            }
            outBy[lost] = w;
            line[tail++] = w;  // viz: match
        }
        int k = line[head];
        for (int x = 1; x <= n; x++) {
            if (x == k) continue;
            boolean met = outBy[x] == k;  // viz: check
            if (!(met && !knew[x]) && ask(k, x)) return -1;
            if (!(met && knew[x]) && !ask(x, k)) return -1;
        }
        return k;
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
