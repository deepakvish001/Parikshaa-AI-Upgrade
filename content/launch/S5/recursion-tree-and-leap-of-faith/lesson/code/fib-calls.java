public class Main {
    static long calls = 0;  // how many times fib was entered

    static long fib(int n) {
        calls++;                          // one node of the recursion tree
        if (n <= 1) return n;             // leaves: fib(0) = 0, fib(1) = 1
        return fib(n - 1) + fib(n - 2);   // two children
    }

    public static void main(String[] args) {
        for (int n : new int[]{4, 10, 20, 30}) {
            calls = 0;
            long f = fib(n);
            System.out.println("fib(" + n + ") = " + f + ", calls = " + calls);
        }
    }
}
