import java.io.*;
import java.util.*;

public class Main {
    static String longestStretch(String seats) {
        int start = 0;
        int bestStart = 0;
        int bestLength = 0;
        for (int i = 0; i < seats.length(); i++) {
            if (seats.charAt(i) != seats.charAt(start)) start = i;
            if (seats.charAt(i) != '-' && i - start + 1 >= bestLength) {
                bestLength = i - start + 1;
                bestStart = start;
            }
        }
        if (bestLength == 0) return "none";
        return seats.substring(bestStart, bestStart + bestLength);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(longestStretch(in.next())).append('\n');
        System.out.print(out);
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
