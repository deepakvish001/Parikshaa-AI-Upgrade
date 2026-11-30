import java.io.*;
import java.util.*;

public class Main {
    static int countDigits(long n) {
        int count = 0;
        while (n > 0) {
            count++;
            n /= 10;
        }
        return count;
    }

    // Wrong: the loop starts at i = 1 and stops before exp, so it multiplies only
    // exp - 1 times. power(5, 3) gives 25, and even 153 is no longer found.
    static long power(long base, int exp) {
        long result = 1;
        for (int i = 1; i < exp; i++) result *= base;
        return result;
    }

    static long digitPowerSum(long n) {
        int k = countDigits(n);
        long total = 0;
        while (n > 0) {
            total += power(n % 10, k);
            n /= 10;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(digitPowerSum(n) == n ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
