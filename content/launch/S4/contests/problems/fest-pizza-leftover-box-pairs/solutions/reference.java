import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // Box i holds p[i] of q[i] slices. Return the number of pairs that make one pizza.
    static long wholePairs(int n, int[] p, int[] q) {
        HashMap<Long, Integer> seen = new HashMap<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            int g = common(p[i], q[i]);
            int a = p[i] / g, b = q[i] / g;
            int found = seen.getOrDefault((long) (b - a) * 1000000007L + b, 0);
            total += found;  // viz: box
            seen.merge((long) a * 1000000007L + b, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n], q = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            q[i] = in.nextInt();
        }
        System.out.println(wholePairs(n, p, q));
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
