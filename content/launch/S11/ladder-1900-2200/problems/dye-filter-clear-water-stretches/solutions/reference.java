import java.io.*;
import java.util.*;

public class Main {
    // m[c] is the filter size of dye c (m[0] unused). Return the number of clear stretches.
    static long clearStretches(int[] m, int[] drops) {
        Random pick = new Random();
        long[] weight = new long[m.length];
        for (int i = 0; i < m.length; i++) weight[i] = pick.nextLong();
        int[] count = new int[m.length];
        long[] states = new long[drops.length + 1];
        long state = 0;
        for (int i = 0; i < drops.length; i++) {
            int c = drops[i];
            state += weight[c];
            if (++count[c] == m[c]) {
                count[c] = 0;
                state -= weight[c] * m[c];
            }
            states[i + 1] = state;  // viz: drop
        }
        Arrays.sort(states);
        long total = 0, same = 0;
        for (int i = 1; i < states.length; i++) {
            same = states[i] == states[i - 1] ? same + 1 : 0;
            total += same;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] m = new int[k + 1];
        for (int i = 1; i <= k; i++) m[i] = in.nextInt();
        int[] drops = new int[n];
        for (int i = 0; i < n; i++) drops[i] = in.nextInt();
        System.out.println(clearStretches(m, drops));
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
