import java.io.*;
import java.util.*;

public class Main {
    // Wrong (too slow): tries every i from 2 to n - 1. For a prime near 10^9
    // that is about 10^9 steps for one number.
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i < n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    static long nextPrime(long n) {
        long candidate = n;
        while (!isPrime(candidate)) candidate++;
        return candidate;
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
