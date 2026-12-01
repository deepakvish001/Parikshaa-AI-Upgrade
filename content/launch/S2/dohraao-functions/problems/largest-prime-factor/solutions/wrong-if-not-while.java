import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses if instead of while, so each factor is divided out only once.
    // For 12 it divides by 2 once, 6 is left, and 6 (not a prime) is printed.
    static long largestPrimeFactor(long n) {
        long answer = 1;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                answer = i;
                n /= i;
            }
        }
        if (n > 1) answer = n;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(largestPrimeFactor(n)).append('\n');
        }
        System.out.print(out);
    }
}
