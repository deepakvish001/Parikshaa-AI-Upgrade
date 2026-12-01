import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while i * i < n, so the square root itself is never tried.
    // Squares of primes such as 9, 25 and 49 are called prime.
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i < n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    static boolean isTwinStart(long n) {
        return isPrime(n) && isPrime(n + 2);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isTwinStart(n) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
