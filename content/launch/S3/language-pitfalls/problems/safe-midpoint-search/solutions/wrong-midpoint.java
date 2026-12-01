import java.io.*;
import java.util.*;

public class Main {
    // The safe test by division, but the textbook middle (lo + hi + 1) / 2. For e = 1 the answer is
    // n, so lo climbs towards n; once n is past 2^62, lo + hi + 1 passes 2^63 - 1 and wraps to a
    // negative number. The search then never ends.
    static long side(long n, int e) {
        long lo = 1, hi = n;
        while (lo < hi) {
            long mid = (lo + hi + 1) / 2;
            boolean fits = mid <= (e == 1 ? n : e == 2 ? n / mid : n / mid / mid);
            if (fits) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken());
            int e = Integer.parseInt(st.nextToken());
            sb.append(side(n, e)).append('\n');
        }
        System.out.print(sb);
    }
}
