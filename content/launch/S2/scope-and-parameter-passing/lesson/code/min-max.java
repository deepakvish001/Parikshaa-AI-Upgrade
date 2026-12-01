public class Main {
    // Two answers at once: return them in a small array {min, max}.
    static int[] minAndMax(int[] a) {
        int lo = a[0], hi = a[0];
        for (int x : a) {
            if (x < lo) lo = x;
            if (x > hi) hi = x;
        }
        return new int[] {lo, hi};
    }

    public static void main(String[] args) {
        int[] temps = {31, 18, 27, 40, 22};
        int[] r = minAndMax(temps);
        System.out.println("min " + r[0] + ", max " + r[1]);
    }
}
