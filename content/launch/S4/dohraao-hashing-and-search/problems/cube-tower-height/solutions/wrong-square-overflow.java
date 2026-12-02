import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            long n = Long.parseLong(br.readLine().trim());
            long lo = 1, hi = Math.min(n, 2000000L), ans = 0;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                long t = mid * (mid + 1) / 2;
                // Mistake: t * t is formed directly. For mid near 10^6, t is about 5 * 10^11 and
                // t * t is about 2.5 * 10^23, far past Long.MAX_VALUE: it wraps around and can look small.
                if (t * t <= n) {
                    ans = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
