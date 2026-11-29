public class Main {
    static int digitSum(long n) {
        if (n < 10) return (int) n;                // one digit: the sum is the digit
        return (int) (n % 10) + digitSum(n / 10);  // last digit + the sum of the rest
    }

    public static void main(String[] args) {
        System.out.println(digitSum(9045));
        System.out.println(digitSum(7));
        System.out.println(digitSum(999999999999L));
    }
}
