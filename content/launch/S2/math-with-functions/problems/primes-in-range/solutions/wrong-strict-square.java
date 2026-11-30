import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while i * i < n (strict). For n = 4, 9, 25, 49, ...
    // the one divisor i = sqrt(n) is never tried, so a prime's square counts as prime.
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i < n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long l = Long.parseLong(st.nextToken()), r = Long.parseLong(st.nextToken());
        long count = 0;
        for (long k = l; k <= r; k++) {
            if (isPrime(k)) count++;
        }
        System.out.println(count);
    }
}
