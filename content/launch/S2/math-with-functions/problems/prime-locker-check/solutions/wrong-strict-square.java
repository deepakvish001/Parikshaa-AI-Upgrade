import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses i * i < n instead of i * i <= n. For n = 49 the loop stops at i = 6,
    // never tries 7, and calls the square of a prime "prime".
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i < n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isPrime(n) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
