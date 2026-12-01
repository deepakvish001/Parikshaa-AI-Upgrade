import java.io.*;
import java.util.*;

public class Main {
    static long divisorCount(long m) {
        long count = 0;
        for (long i = 1; i * i <= m; i++) {
            if (m % i == 0) count += (i * i == m) ? 1 : 2;
        }
        return count;
    }

    // Wrong (too slow): counts the divisors of every number from 1 to n. Each
    // count is fast, but for n = 10^10 that is 10^10 numbers, about 10^15 steps.
    static long countThreeDivisors(long n) {
        long count = 0;
        for (long m = 1; m <= n; m++) {
            if (divisorCount(m) == 3) count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(countThreeDivisors(n)).append('\n');
        }
        System.out.print(out);
    }
}
