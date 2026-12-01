public class Main {
    // Leap of faith: assume sumFrom(a, i + 1) already gives the sum of a[i+1..].
    static long sumFrom(long[] a, int i) {
        if (i == a.length) return 0;      // base case: nothing left to add
        return a[i] + sumFrom(a, i + 1);  // my item + the rest (trusted)
    }

    public static void main(String[] args) {
        long[] a = {7, 3, 9, 1};
        System.out.println(sumFrom(a, 0));
        long[] empty = {};
        System.out.println(sumFrom(empty, 0));
    }
}
