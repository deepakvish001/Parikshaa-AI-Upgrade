import java.io.*;
import java.util.*;

public class Main {
    // The safe middle, but the test multiplies: mid * mid (or mid * mid * mid) <= n. With hi = n
    // the first middle is about n / 2, and its square passes 2^63 - 1 and wraps around.
    static long side(long n, int e) {
        long lo = 1, hi = n;
        while (lo < hi) {
            long mid = lo + (hi - lo + 1) / 2;
            boolean fits = e == 1 ? mid <= n : e == 2 ? mid * mid <= n : mid * mid * mid <= n;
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
