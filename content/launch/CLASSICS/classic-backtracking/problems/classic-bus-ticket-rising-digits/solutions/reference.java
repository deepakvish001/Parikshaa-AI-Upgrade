import java.io.*;
import java.util.*;

public class Main {
    // n is a string of digits. Return the largest number not above n with digits that never fall.
    static String risingTicket(String n) {
        char[] d = n.toCharArray();
        int cut = d.length;
        for (int i = d.length - 1; i > 0; i--) {
            if (d[i - 1] > d[i]) {  // viz: check
                d[i - 1]--;
                cut = i;
            }
        }
        for (int i = cut; i < d.length; i++) d[i] = '9';
        int start = 0;
        while (d[start] == '0') start++;
        return new String(d, start, d.length - start);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(risingTicket(in.next())).append('\n');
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
