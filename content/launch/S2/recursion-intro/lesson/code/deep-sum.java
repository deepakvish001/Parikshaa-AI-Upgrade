public class Main {
    static long sumTo(int n) {
        if (n == 0) return 0;
        return n + sumTo(n - 1);         // n frames on the stack at the deepest point
    }

    public static void main(String[] args) {
        System.out.println("sum to 100 = " + sumTo(100));
        System.out.println("sum to 10000 = " + sumTo(10000));
    }
}
