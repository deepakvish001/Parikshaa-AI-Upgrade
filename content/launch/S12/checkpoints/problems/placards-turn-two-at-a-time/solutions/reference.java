import java.io.*;
import java.util.*;

public class Main {
    static long minSteps(int n, String now, String want) {
        long balance = 0;
        long steps = 0;
        for (int i = 0; i < n; i++) {
            int have = (now.charAt(i) == 'G' ? 1 : 0) ^ (i & 1);
            int need = (want.charAt(i) == 'G' ? 1 : 0) ^ (i & 1);
            balance += have - need;
            steps += Math.abs(balance);  // viz: seat
        }
        return balance == 0 ? steps : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String now = in.next();
        String want = in.next();
        System.out.println(minSteps(n, now, want));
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
