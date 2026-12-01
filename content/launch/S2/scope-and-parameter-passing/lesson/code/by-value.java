public class Main {
    static void tryToDouble(int x) {   // x is a copy
        x = x * 2;
    }

    // Java has no int&. To change one number, return the new value instead.
    static int doubled(int x) {
        return x * 2;
    }

    // A swap of two ints cannot work: a and b are copies.
    static void trySwap(int a, int b) {
        int t = a;
        a = b;
        b = t;
    }

    public static void main(String[] args) {
        int n = 7;
        tryToDouble(n);
        System.out.println("after tryToDouble: " + n);
        n = doubled(n);
        System.out.println("after n = doubled(n): " + n);
        int p = 1, q = 2;
        trySwap(p, q);
        System.out.println("p = " + p + ", q = " + q);
    }
}
