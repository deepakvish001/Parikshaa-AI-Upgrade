public class Main {
    static int calls = 0;

    // Largest value in a[lo..hi]. Trust both halves, then compare two numbers.
    static int bestOf(int[] a, int lo, int hi) {
        calls++;
        if (lo == hi) return a[lo];               // one item: it is the largest
        int mid = (lo + hi) / 2;
        int left = bestOf(a, lo, mid);
        int right = bestOf(a, mid + 1, hi);
        return left > right ? left : right;
    }

    public static void main(String[] args) {
        int[] a = {4, 17, 8, 2, 23, 5, 11};
        System.out.println(bestOf(a, 0, a.length - 1));
        System.out.println("calls = " + calls);  // 2n - 1 = 13
    }
}
