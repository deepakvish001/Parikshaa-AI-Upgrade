import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts the days of a slab from its first day (d - 8, d - 31) instead of from the
    // last day of the slab before it (d - 7, d - 30), so it drops one day in every higher slab.
    static long fineOf(long d, long p) {
        long raw;
        if (d <= 7) raw = 2 * d;
        else if (d <= 30) raw = 14 + 5 * (d - 8);
        else raw = 14 + 5 * 22 + 10 * (d - 31);
        return raw <= p ? raw : p;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long d = Long.parseLong(st.nextToken()), p = Long.parseLong(st.nextToken());
            if (i > 0) out.append(' ');
            out.append(fineOf(d, p));
        }
        System.out.println(out);
    }
}
