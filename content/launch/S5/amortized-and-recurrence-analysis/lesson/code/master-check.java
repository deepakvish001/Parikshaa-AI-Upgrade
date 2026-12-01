public class Main {
    // Worked example 4: from code to recurrence to answer.
    // solve(n) loops over n items, then calls itself on n/2 three times.
    // Recurrence: T(n) = 3T(n/2) + n, T(1) = 1. Master: a=3, b=2, d=1, and 3 > 2^1, so the leaves win:
    // T(n) = O(n^log2(3)), about O(n^1.585). Exact for n = 2^k: T = 3^(k+1) - 2^(k+1).
    static long work;

    static void solve(long n) {
        for (long i = 0; i < n; i++) work++;
        if (n > 1) { solve(n / 2); solve(n / 2); solve(n / 2); }
    }

    public static void main(String[] args) {
        System.out.printf("%-5s %-6s %-10s %-10s %s%n", "k", "n", "counted", "formula", "leaves 3^k");
        long p3 = 1, p2 = 1;           // 3^k and 2^k
        for (int k = 0; k <= 10; k++) {
            work = 0;
            solve(p2);
            long formula = 3 * p3 - 2 * p2;
            System.out.printf("%-5d %-6d %-10d %-10d %d%n", k, p2, work, formula, p3);
            p3 *= 3; p2 *= 2;
        }
    }
}
