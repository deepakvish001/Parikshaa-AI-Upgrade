import java.io.*;
import java.util.*;

public class Main {
    static long bestSpell(int n, int[] value) {
        long none = -1000000000000L;
        long rest = 0, one = none, two = none;
        for (int i = 0; i < n; i++) {
            long newRest = Math.max(rest, Math.max(one, two));
            long newOne = rest + value[i];
            long newTwo = one + value[i];
            rest = newRest; one = newOne; two = newTwo;  // viz: over
        }
        return Math.max(rest, Math.max(one, two));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] value = new int[n];
        for (int i = 0; i < n; i++) value[i] = in.nextInt();
        System.out.println(bestSpell(n, value));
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
