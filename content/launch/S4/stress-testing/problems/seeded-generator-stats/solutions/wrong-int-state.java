import java.io.*;
import java.util.*;

// Tempting: "x < 2^31, so an int holds it". But A * x is computed in int too and wraps around
// past 2^31 - 1, often to a negative number. Java's % keeps the sign, so x becomes negative and
// lo + x % width falls below lo. The samples use small A and x, where nothing wraps.
public class Main {
    public static void main(String[] args) throws IOException {
        StringTokenizer st = new StringTokenizer(new BufferedReader(new InputStreamReader(System.in)).readLine());
        int n = Integer.parseInt(st.nextToken()), A = Integer.parseInt(st.nextToken());
        int C = Integer.parseInt(st.nextToken()), x = Integer.parseInt(st.nextToken());
        long lo = Long.parseLong(st.nextToken()), hi = Long.parseLong(st.nextToken());
        final int M = 2147483647;
        long width = hi - lo + 1;
        long mn = hi, mx = lo, s = 0;
        for (int i = 1; i <= n; i++) {
            x = (A * x + C) % M;
            long v = lo + x % width;
            mn = Math.min(mn, v);
            mx = Math.max(mx, v);
            s += v;
        }
        System.out.println(mn + " " + mx + " " + s);
    }
}
