public class Main {
    // Sum of the divisors of n smaller than n (proper divisors).
    static long properDivisorSum(long n) {
        if (n == 1) return 0;
        long sum = 1;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                sum += i;
                if (i != n / i) sum += n / i;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        long[] nums = {6, 12, 28, 1};
        for (long n : nums) {
            long s = properDivisorSum(n);
            System.out.println(n + ": " + s + (s == n ? " perfect" : s > n ? " abundant" : " deficient"));
        }
    }
}
