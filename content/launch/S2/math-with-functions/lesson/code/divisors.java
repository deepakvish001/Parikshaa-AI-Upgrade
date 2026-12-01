public class Main {
    // Counts the divisors of n by walking i up to sqrt(n): i and n / i come as a pair.
    static int countDivisors(long n) {
        int count = 0;
        for (long i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                count++;                      // i
                if (i != n / i) count++;      // its partner n / i
            }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countDivisors(36));
        System.out.println(countDivisors(28));
        System.out.println(countDivisors(1));
        System.out.println(countDivisors(1000000000000L));
    }
}
