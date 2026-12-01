import java.util.Scanner;

public class Main {
    // T(1) = 1 and T(n) = a * T(n / b) + n for n >= 2 (n / b rounds down).
    static long t(long n, long a, long b) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        long a = in.nextLong(), b = in.nextLong(), n = in.nextLong();
        System.out.println(t(n, a, b));
    }
}
