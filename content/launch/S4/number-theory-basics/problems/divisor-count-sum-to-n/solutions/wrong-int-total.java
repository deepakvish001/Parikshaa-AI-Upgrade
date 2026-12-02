import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = Long.parseLong(br.readLine().trim());
            long s = (long) Math.sqrt((double) n);
            while (s * s > n) s--;
            while ((s + 1) * (s + 1) <= n) s++;
            int half = 0;   // Bug: the sum passes 2^31 - 1 and wraps around
            for (long k = 1; k <= s; k++) half += n / k;
            long ans = 2L * half - s * s;
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}
