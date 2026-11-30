public class Main {
    static long calls = 0;

    static long fib(int n) {
        calls++;
        if (n <= 1) return n;                    // fib(0) = 0, fib(1) = 1
        return fib(n - 1) + fib(n - 2);          // TWO calls: the tree doubles
    }

    public static void main(String[] args) {
        for (int n : new int[]{10, 20, 30}) {
            calls = 0;
            long f = fib(n);
            System.out.println("fib(" + n + ") = " + f + " after " + calls + " calls");
        }
    }
}
