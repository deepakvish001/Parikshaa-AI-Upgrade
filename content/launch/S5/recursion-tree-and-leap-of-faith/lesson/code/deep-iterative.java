public class Main {
    // Recursive: depth n. Fine for small n; on a default Java stack it can fail near 10^4.
    static long sumToRec(long n) {
        if (n == 0) return 0;
        return n + sumToRec(n - 1);
    }

    // Iterative: the same work, no frames pile up. Safe for any n.
    static long sumToLoop(long n) {
        long total = 0;
        for (long k = n; k >= 1; k--) total += k;  // the frames' work, bottom to top
        return total;
    }

    public static void main(String[] args) {
        System.out.println(sumToRec(5000));
        System.out.println(sumToLoop(100000));
        System.out.println(sumToLoop(10000000));
    }
}
