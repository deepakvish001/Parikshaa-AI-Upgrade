import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int g = in.nextInt();
        long k = in.nextLong();
        long[][] groups = new long[g][2];   // (reading, count)
        for (int t = 0; t < g; t++) {
            groups[t][0] = in.nextLong();
            groups[t][1] = in.nextLong();
        }
        long best = 0;
        // TODO: remove exactly k readings so that the largest minus the smallest kept reading is as small as possible
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
