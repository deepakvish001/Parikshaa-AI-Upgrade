import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds i + n / i for every divisor i, so on a perfect square the
    // root is added twice. 16 gets 1 + 2 + 8 + 4 + 4 = 19 and looks ABUNDANT.
    static long properDivisorSum(long n) {
        if (n == 1) return 0;
        long total = 1;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) total += i + n / i;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            long s = properDivisorSum(n);
            out.append(s == n ? "PERFECT" : s > n ? "ABUNDANT" : "DEFICIENT").append('\n');
        }
        System.out.print(out);
    }
}
