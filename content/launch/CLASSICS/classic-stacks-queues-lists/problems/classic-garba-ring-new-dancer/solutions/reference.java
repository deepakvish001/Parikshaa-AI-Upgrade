import java.io.*;
import java.util.*;

public class Main {
    // val and after use dancers 1..n. Return the numbers of the new ring from start.
    static int[] joinRing(int n, int[] val, int[] after, int start, int x) {
        int[] ring = new int[n];
        int node = start;
        for (int i = 0; i < n; i++) {
            ring[i] = val[node];
            node = after[node];
        }
        int place = 1;
        for (int i = 0; i < n; i++) {
            int a = ring[i], b = ring[(i + 1) % n];
            boolean fits = (a <= x && x <= b) || (a > b && (x >= a || x <= b));  // viz: check
            if (fits) {
                place = i + 1;
                break;
            }
        }
        int[] result = new int[n + 1];
        for (int i = 0; i < place; i++) result[i] = ring[i];
        result[place] = x;
        for (int i = place; i < n; i++) result[i + 1] = ring[i];
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), start = in.nextInt(), x = in.nextInt();
        int[] val = new int[n + 1], after = new int[n + 1];
        for (int i = 1; i <= n; i++) val[i] = in.nextInt();
        for (int i = 1; i <= n; i++) after[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : joinRing(n, val, after, start, x)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
