import java.io.*;
import java.util.*;

public class Main {
    static long bestStitching(int[] earn) {
        long rest = 0, one = 0, two = 0;
        for (int money : earn) {
            long newRest = Math.max(rest, Math.max(one, two));
            two = one + money;
            one = rest + money;
            rest = newRest;  // viz: day
        }
        return Math.max(rest, Math.max(one, two));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] earn = new int[n];
        for (int i = 0; i < n; i++) earn[i] = in.nextInt();
        System.out.println(bestStitching(earn));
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
