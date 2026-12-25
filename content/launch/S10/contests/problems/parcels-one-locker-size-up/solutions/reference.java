import java.io.*;
import java.util.*;

public class Main {
    static long maxStored(int k, long[] parcels, long[] lockers) {
        long stored = 0, waiting = 0;
        for (int i = 0; i < k; i++) {
            long old = Math.min(waiting, lockers[i]);
            long own = Math.min(parcels[i], lockers[i] - old);  // viz: size
            stored += old + own;
            waiting = parcels[i] - own;
        }
        return stored;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[] parcels = new long[k];
        long[] lockers = new long[k];
        for (int i = 0; i < k; i++) parcels[i] = in.nextLong();
        for (int i = 0; i < k; i++) lockers[i] = in.nextLong();
        System.out.println(maxStored(k, parcels, lockers));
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
