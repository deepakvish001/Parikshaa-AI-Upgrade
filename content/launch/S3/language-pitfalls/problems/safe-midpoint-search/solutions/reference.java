import java.io.*;
import java.util.*;

public class Main {
    // Binary search the side x in [1, n] for every question. 2 safe forms keep every value inside
    // long, even for n = 9223372036854775807. The middle is lo + (hi - lo + 1) / 2, so lo + hi is
    // never formed: for e = 1 the answer is n itself and lo climbs all the way up. And x^e <= n is
    // tested as x <= n, x <= n / x or x <= n / x / x, so no product is formed.
    static long side(long n, int e) {
        long lo = 1, hi = n;
        while (lo < hi) {
            long mid = lo + (hi - lo + 1) / 2;
            boolean fits = mid <= (e == 1 ? n : e == 2 ? n / mid : n / mid / mid);     // viz: probe
            if (fits) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken());
            int e = Integer.parseInt(st.nextToken());
            long x = side(n, e);
            sb.append(x).append('\n');                                             // viz: answer
        }
        System.out.print(sb);
    }
}
