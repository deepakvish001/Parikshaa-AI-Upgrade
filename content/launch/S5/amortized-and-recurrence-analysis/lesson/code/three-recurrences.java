public class Main {
    // Three small recursive functions. Each one adds 1 to a counter for every unit of work.
    // We write each recurrence from the code, then compare the count with its closed form.
    static long steps;

    // T(n) = T(n/2) + 1: look at the middle, keep one half.
    static void halve(int n) { steps++; if (n > 1) halve(n / 2); }

    // T(n) = 2T(n/2) + 1: split in two, O(1) to combine.
    static void splitTwo(int n) { steps++; if (n > 1) { splitTwo(n / 2); splitTwo(n / 2); } }

    // T(n) = 2T(n/2) + n: split in two, then a loop over all n items.
    static void splitScan(int n) {
        for (int i = 0; i < n; i++) steps++;
        if (n > 1) { splitScan(n / 2); splitScan(n / 2); }
    }

    public static void main(String[] args) {
        System.out.printf("%-6s %-14s %-14s %-14s%n", "n", "halve/log+1", "splitTwo/2n-1", "splitScan/n(log+1)");
        for (int k = 0; k <= 10; k += 2) {
            int n = 1 << k;
            steps = 0; halve(n);     long a = steps;
            steps = 0; splitTwo(n);  long b = steps;
            steps = 0; splitScan(n); long c = steps;
            System.out.printf("%-6d %3d = %-8d %5d = %-6d %6d = %d%n", n, a, k + 1, b, 2 * n - 1, c, n * (k + 1));
        }
    }
}
