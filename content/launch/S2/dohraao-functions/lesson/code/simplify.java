public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Prints p/q in lowest terms. Nothing to return, so it is void.
    static void printSimplified(long p, long q) {
        long g = gcdOf(p, q);
        System.out.println(p / g + "/" + q / g);
    }

    public static void main(String[] args) {
        printSimplified(84, 36);
        printSimplified(10, 4);
        printSimplified(7, 1);
        printSimplified(0, 5);
    }
}
