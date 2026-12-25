import java.io.*;
import java.util.*;

public class Main {
    static int best, who;

    static void offer(int length, int booking) {
        if (length > best || (length == best && booking < who)) {
            best = length;
            who = booking;
        }
    }

    // s[i] and e[i] are the times of booking i + 1. Return {length, booking}.
    static int[] bestCancel(int n, int T, int[] s, int[] e) {
        // TODO: your code here
        return new int[] {0, 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
