import java.io.*;
import java.util.*;

public class Main {
    // days[i] is a number of nights. Return the count of clean records for each, modulo 998244353.
    static long[] countRecords(int[] days) {
        final long mod = 998244353;
        int top = 0;
        for (int n : days) top = Math.max(top, n);
        long[] total = new long[top + 1];
        long a = 1, b = 0, c = 0, d = 0, e = 0, f = 0;
        for (int night = 0; night <= top; night++) {
            total[night] = (a + b + c + d + e + f) % mod;  // viz: night
            long clean = a + b + c;
            long missed = d + e + f;
            f = e;
            e = d;
            d = (clean + missed) % mod;
            c = b;
            b = a;
            a = clean % mod;
        }
        long[] answer = new long[days.length];
        for (int i = 0; i < days.length; i++) answer[i] = total[days[i]];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] days = new int[q];
        for (int i = 0; i < q; i++) days[i] = in.nextInt();
        long[] answer = countRecords(days);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) out.append(i > 0 ? " " : "").append(answer[i]);
        System.out.println(out);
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
