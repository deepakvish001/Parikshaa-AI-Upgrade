import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000000;
    static int[] cnt = new int[MAXV + 1];  // made once, as a static field; box MAXV exists

    // Walk the scans in order. The first roll whose box reaches 2 is scanned for the
    // second time before any other roll is, so it is the answer.
    static int firstRepeated(int[] rolls) {
        for (int i = 0; i < rolls.length; i++) {
            int x = rolls[i];
            cnt[x]++;
            int times = cnt[x];  // viz: scan
            if (times == 2) {
                return x;  // viz: found
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] rolls = new int[n];
        for (int i = 0; i < n; i++) rolls[i] = in.nextInt();
        System.out.println(firstRepeated(rolls));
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
