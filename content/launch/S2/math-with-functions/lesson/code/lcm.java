public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Divide first, then multiply, so the middle value never gets bigger than the answer.
    static long lcmOf(long a, long b) {
        return a / gcdOf(a, b) * b;
    }

    public static void main(String[] args) {
        System.out.println(lcmOf(4, 6));
        System.out.println(lcmOf(7, 5));
        System.out.println(lcmOf(1000000000, 999999999));
    }
}
