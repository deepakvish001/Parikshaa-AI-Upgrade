public class Main {
    static long factorial(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }

    // nCr without big factorials: multiply and divide step by step. Each middle value is itself a C(n, k).
    static long nCr(int n, int r) {
        if (r < 0 || r > n) return 0;
        if (r > n - r) r = n - r;
        long c = 1;
        for (int i = 0; i < r; i++) c = c * (n - i) / (i + 1);
        return c;
    }

    public static void main(String[] args) {
        System.out.println(factorial(5) + " " + factorial(20));
        System.out.println(nCr(5, 2) + " " + nCr(10, 0) + " " + nCr(50, 25));
    }
}
