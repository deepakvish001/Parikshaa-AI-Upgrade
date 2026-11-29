public class Main {
    static int digitSum(long n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }

    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++)
            if (n % i == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        long[] nums = {23, 47, 100, 999};
        for (long n : nums) {
            int s = digitSum(n);
            System.out.println(n + " -> " + s + (isPrime(s) ? " prime" : " not prime"));
        }
    }
}
