public class Main {
    // True if n is prime. Checks divisors only up to sqrt(n).
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        long[] tests = {1, 2, 9, 29, 97, 1000000007};
        for (long n : tests) System.out.println(n + (isPrime(n) ? " prime" : " not prime"));
    }
}
