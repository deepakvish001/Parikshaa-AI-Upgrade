import java.util.Scanner;

public class Main {
    // T(1) = 1 and T(n) = a * T(n / b) + n for n >= 2 (n / b rounds down).
    // All a children have the same size, so one call is enough: multiply its answer by a.
    // That is one call per level, about log_b(n) calls, not a^depth calls.
    static long t(long n, long a, long b) {
        if (n == 1) return 1;
        return a * t(n / b, a, b) + n;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        long a = in.nextLong(), b = in.nextLong(), n = in.nextLong();
        System.out.println(t(n, a, b));
    }
}
