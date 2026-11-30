import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the count in an int. "count += n / p" compiles in Java (+= casts
    // silently), but the answer for n near 10^18 is about 2.5 * 10^17, so it wraps.
    static long trailingZeros(long n) {
        int count = 0;
        for (long p = 5; p <= n; p *= 5) {
            count += n / p;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(trailingZeros(n)).append('\n');
        }
        System.out.print(out);
    }
}
