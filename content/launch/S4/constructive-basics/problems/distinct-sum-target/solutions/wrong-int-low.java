import java.io.*;
import java.util.*;

// Mistake: computes the lower bound n * (n + 1) / 2 in int. For n = 10^5 the product is about
// 10^10 and wraps around, so the bound comes out far too small. Then a total below the true
// bound is accepted, and the extra that is added on top is wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        final long CAP = 1000000000L;
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long s = Long.parseLong(st.nextToken());
            int low = n * (n + 1) / 2;
            long high = n * CAP - (long) n * (n - 1) / 2;
            if (s < low || s > high) {
                out.append("-1\n");
                continue;
            }
            long[] a = new long[n + 1];
            for (int i = 1; i <= n; i++) a[i] = i;
            long extra = s - low;
            for (int i = n; i >= 1 && extra > 0; i--) {
                long add = Math.min(extra, CAP - (n - i) - a[i]);
                a[i] += add;
                extra -= add;
            }
            for (int i = 1; i <= n; i++) out.append(a[i]).append(i == n ? '\n' : ' ');
        }
        System.out.print(out);
    }
}
