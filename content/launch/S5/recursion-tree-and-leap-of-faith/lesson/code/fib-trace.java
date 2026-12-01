public class Main {
    // fib(3) with every call and return printed, indented by depth.
    static int fib(int n, int depth) {
        System.out.println("  ".repeat(depth) + "call fib(" + n + ")");
        int res;
        if (n <= 1) res = n;
        else res = fib(n - 1, depth + 1) + fib(n - 2, depth + 1);
        System.out.println("  ".repeat(depth) + "fib(" + n + ") returns " + res);
        return res;
    }

    public static void main(String[] args) {
        fib(3, 0);
    }
}
