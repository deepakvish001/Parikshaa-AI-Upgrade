import java.io.*;
import java.util.*;

public class Main {
    // parent[i] is the point before point i, for i = 2..n. Return the number as decimal text.
    static String smallestCrowd(int n, int[] parent) {
        int[] ways = new int[n + 1], head = new int[n + 1], nextKid = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            ways[parent[v]]++;
            nextKid[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] least = new int[n + 1];
        for (int p = 2; p <= n; p++)
            if (least[p] == 0)
                for (int m = p; m <= n; m += p)
                    if (least[m] == 0) least[m] = p;
        int[] used = new int[n + 1], best = new int[n + 1], todo = new int[2 * n + 2];
        int size = 0;
        todo[size++] = 1;
        while (size > 0) {
            int item = todo[--size];
            boolean leaving = item < 0;
            int v = Math.abs(item);
            for (int c = ways[v]; c > 1; c /= least[c]) {
                int p = least[c];
                used[p] += leaving ? -1 : 1;
                best[p] = Math.max(best[p], used[p]);
            }
            if (!leaving) {
                todo[size++] = -v;  // viz: enter
                for (int k = head[v]; k != 0; k = nextKid[k]) todo[size++] = k;
            }
        }
        java.math.BigInteger answer = java.math.BigInteger.ONE;
        long chunk = 1;
        for (int p = 2; p <= n; p++)
            for (int i = 0; i < best[p]; i++) {
                if (chunk * p > 1000000000L) {
                    answer = answer.multiply(java.math.BigInteger.valueOf(chunk));
                    chunk = 1;
                }
                chunk *= p;
            }
        return answer.multiply(java.math.BigInteger.valueOf(chunk)).toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(smallestCrowd(n, parent));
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
