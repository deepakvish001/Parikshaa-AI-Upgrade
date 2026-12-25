import java.io.*;
import java.util.*;

public class Main {
    static int strongest(int n, long[] lift, long[] weight) {
        int best = 0;
        for (int i = 1; i < n; i++) {
            long mine = lift[i] * weight[best];  // viz: cross
            long theirs = lift[best] * weight[i];
            if (mine > theirs || (mine == theirs && weight[i] < weight[best])) best = i;
        }
        return best + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] lift = new long[n], weight = new long[n];
        for (int i = 0; i < n; i++) lift[i] = in.nextLong();
        for (int i = 0; i < n; i++) weight[i] = in.nextLong();
        System.out.println(strongest(n, lift, weight));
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
