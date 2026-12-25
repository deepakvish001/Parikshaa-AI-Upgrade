import java.io.*;
import java.util.*;

public class Main {
    static long smallestPurse(long[] need, long[] change) {
        List<long[]> gain = new ArrayList<>(), loss = new ArrayList<>();
        for (int i = 0; i < need.length; i++) {
            if (change[i] >= 0) gain.add(new long[]{need[i], change[i]});
            else loss.add(new long[]{need[i], change[i]});
        }
        gain.sort((x, y) -> Long.compare(x[0], y[0]));
        loss.sort((x, y) -> Long.compare(y[0] + y[1], x[0] + x[1]));
        gain.addAll(loss);
        long have = 0, start = 0;
        for (long[] j : gain) {
            start = Math.max(start, j[0] - have);  // viz: job
            have += j[1];
        }
        return start;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] need = new long[n], change = new long[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextLong();
            change[i] = in.nextLong();
        }
        System.out.println(smallestPurse(need, change));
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
