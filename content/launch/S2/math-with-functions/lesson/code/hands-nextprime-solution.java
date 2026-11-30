import java.io.*;
import java.util.*;

public class Main {
    // Return true if n is prime. Check i while i * i <= n.
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    // Return the smallest prime that is >= n.
    static long nextPrime(long n) {
        long m = n;
        while (!isPrime(m)) m++;
        return m;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(nextPrime(n)).append('\n');
        }
        System.out.print(out);
    }
}
