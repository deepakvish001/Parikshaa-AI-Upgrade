import java.io.*;
import java.util.*;

public class Main {
    // m is the weight of the drop, drops holds the n other weights.
    static boolean canSwallowAll(int m, int n, int[] drops) {
        Arrays.sort(drops);
        long weight = m;
        for (int i = 0; i < n; i++) {
            if (drops[i] > weight) return false;
            weight += drops[i];  // viz: grow
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int n = in.nextInt();
        int[] drops = new int[n];
        for (int i = 0; i < n; i++) drops[i] = in.nextInt();
        System.out.println(canSwallowAll(m, n, drops) ? "YES" : "NO");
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
