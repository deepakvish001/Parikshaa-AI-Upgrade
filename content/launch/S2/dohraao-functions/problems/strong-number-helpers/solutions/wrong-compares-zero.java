import java.io.*;
import java.util.*;

public class Main {
    static long factorial(int d) {
        long result = 1;
        for (int k = 2; k <= d; k++) result *= k;
        return result;
    }

    // Wrong: the digit loop eats n down to 0, and then the sum is compared with that 0,
    // not with the original number. The answer is always NO.
    static boolean isStrong(long n) {
        long total = 0;
        while (n > 0) {
            total += factorial((int) (n % 10));
            n /= 10;
        }
        return total == n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isStrong(n) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
