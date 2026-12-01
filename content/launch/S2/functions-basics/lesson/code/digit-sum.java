public class Main {
    // Sum of the digits of n (n >= 0).
    static int digitSum(long n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }

    public static void main(String[] args) {
        long p = 4071, q = 999;
        System.out.println(digitSum(p) + " " + digitSum(q));
        if (digitSum(p) > digitSum(q)) System.out.println("first");
        else if (digitSum(p) < digitSum(q)) System.out.println("second");
        else System.out.println("equal");
    }
}
