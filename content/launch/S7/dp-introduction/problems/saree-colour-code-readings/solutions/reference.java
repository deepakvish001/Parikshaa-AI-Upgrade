import java.io.*;
import java.util.*;

public class Main {
    static int countReadings(String slip, int lo, int hi) {
        int n = slip.length();
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            long total = 0;
            int value = 0, place = 1;
            for (int size = 1; size <= 3 && size <= i; size++) {
                value += (slip.charAt(i - size) - '0') * place;
                place *= 10;
                if (slip.charAt(i - size) != '0' && value >= lo && value <= hi) total += ways[i - size];
            }
            ways[i] = total % 1000000007;  // viz: digit
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int lo = in.nextInt(), hi = in.nextInt();
        System.out.println(countReadings(in.next(), lo, hi));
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
