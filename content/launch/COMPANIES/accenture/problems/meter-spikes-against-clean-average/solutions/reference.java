import java.io.*;
import java.util.*;

public class Main {
    static int countSpikes(long k, long[] use) {
        long total = use[0], days = 1;
        int spikes = 0;
        for (int i = 1; i < use.length; i++) {
            if (use[i] * days > total + k * days) {
                spikes++;  // viz: spike
            } else {
                total += use[i]; days++;  // viz: keep
            }
        }
        return spikes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] use = new long[n];
        for (int i = 0; i < n; i++) use[i] = in.nextLong();
        System.out.println(countSpikes(k, use));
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
