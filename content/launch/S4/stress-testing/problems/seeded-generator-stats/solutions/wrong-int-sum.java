import java.io.*;
import java.util.*;

// Tempting: every value fits in an int, so the sum "should" too. But 10^6 values of up to
// 10^9 add up to 10^15; the int sum wraps around past 2^31 - 1.
public class Main {
    public static void main(String[] args) throws IOException {
        StringTokenizer st = new StringTokenizer(new BufferedReader(new InputStreamReader(System.in)).readLine());
        long n = Long.parseLong(st.nextToken()), A = Long.parseLong(st.nextToken());
        long C = Long.parseLong(st.nextToken()), x = Long.parseLong(st.nextToken());
        long lo = Long.parseLong(st.nextToken()), hi = Long.parseLong(st.nextToken());
        final long M = 2147483647L;
        long width = hi - lo + 1;
        long mn = hi, mx = lo;
        int s = 0;
        for (long i = 1; i <= n; i++) {
            x = (A * x + C) % M;
            long v = lo + x % width;
            mn = Math.min(mn, v);
            mx = Math.max(mx, v);
            s += (int) v;
        }
        System.out.println(mn + " " + mx + " " + s);
    }
}
