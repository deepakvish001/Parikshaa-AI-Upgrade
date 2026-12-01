import java.io.*;
import java.util.*;

public class Main {
    static int digitSum(long n) {
        int total = 0;
        while (n > 0) {
            total += (int) (n % 10);
            n /= 10;
        }
        return total;
    }

    // Wrong: d * d < x stops one step early. For 4, 9, 25, 49 or 121 the
    // divisor d with d * d == x is never tried, so these squares look prime.
    static boolean isPrime(int x) {
        if (x < 2) return false;
        for (int d = 2; d * d < x; d++) {
            if (x % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isPrime(digitSum(n)) ? "LUCKY" : "PLAIN").append('\n');
        }
        System.out.print(out);
    }
}
