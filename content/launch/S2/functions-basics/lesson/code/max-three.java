public class Main {
    static long maxOfTwo(long x, long y) {
        if (x > y) return x;
        return y;
    }

    static long maxOfThree(long a, long b, long c) {
        long best = maxOfTwo(a, b);
        best = maxOfTwo(best, c);
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxOfThree(12, 45, 30));
        System.out.println(maxOfThree(-5, -9, -2));
        System.out.println(maxOfThree(8, 8, 3));
    }
}
