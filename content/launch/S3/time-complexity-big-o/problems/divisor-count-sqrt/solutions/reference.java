import java.io.*;

public class Main {
    // Divisors come in pairs (i, n / i) with i <= sqrt(n), so i only goes up to 10^6.
    // i is long, so i * i is computed in 64 bits and never overflows.
    static int countDivisors(long n) {
        int count = 0;                // viz: start
        for (long i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                if (i * i == n) {
                    count += 1;       // viz: square
                } else {
                    count += 2;       // viz: pair
                }
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(br.readLine().trim());
        int answer = countDivisors(n);   // viz: answer
        System.out.println(answer);
    }
}
