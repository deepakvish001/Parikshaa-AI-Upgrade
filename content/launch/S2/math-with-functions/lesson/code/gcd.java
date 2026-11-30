public class Main {
    // Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static void main(String[] args) {
        System.out.println(gcdOf(84, 36));
        System.out.println(gcdOf(17, 5));
        System.out.println(gcdOf(0, 9));
        System.out.println(gcdOf(1000000000000L, 750000000000L));
    }
}
