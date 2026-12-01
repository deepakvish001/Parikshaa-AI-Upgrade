public class Main {
    static long steps = 0;

    static long seed = 5;
    static int rnd(int m) {                           // small fixed generator, same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    // Dutch national flag. Invariant while i <= gt:
    //   a[lo..lt-1] < v,  a[lt..i-1] == v,  a[i..gt] not seen yet,  a[gt+1..hi] > v.
    static int[] threeWay(int[] a, int lo, int hi, int v) {
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            steps++;
            if (a[i] < v) swap(a, lt++, i++);
            else if (a[i] > v) swap(a, i, gt--);      // do not move i: the new a[i] is unseen
            else i++;
        }
        return new int[] {lt, gt};                    // a[lt..gt] all equal v: done for good
    }

    static void quickSort3(int[] a, int lo, int hi) {
        while (lo < hi) {
            int v = a[lo + rnd(hi - lo + 1)];
            int[] r = threeWay(a, lo, hi, v);
            int lt = r[0], gt = r[1];
            if (lt - lo < hi - gt) { quickSort3(a, lo, lt - 1); lo = gt + 1; }
            else { quickSort3(a, gt + 1, hi); hi = lt - 1; }
        }
    }

    static boolean isSorted(int[] a) {
        for (int k = 1; k < a.length; k++) if (a[k - 1] > a[k]) return false;
        return true;
    }

    public static void main(String[] args) {
        int[] a = {4, 9, 4, 1, 4, 7, 2, 4};
        int[] r = threeWay(a, 0, a.length - 1, 4);
        StringBuilder sb = new StringBuilder("split around 4:");
        for (int x : a) sb.append(" ").append(x);
        System.out.println(sb);
        System.out.println("less: 0.." + (r[0] - 1) + ", equal: " + r[0] + ".." + r[1] + ", greater: " + (r[1] + 1) + ".." + (a.length - 1));

        int[] same = new int[1000];
        java.util.Arrays.fill(same, 7);
        steps = 0;
        quickSort3(same, 0, 999);
        System.out.println("n = 1000, all equal: three-way steps = " + steps);

        int[] few = new int[1000];
        for (int k = 0; k < few.length; k++) few[k] = rnd(10);   // only the values 0..9
        steps = 0;
        quickSort3(few, 0, 999);
        System.out.println("n = 1000, values 0..9: three-way steps = " + steps
            + ", sorted = " + (isSorted(few) ? "yes" : "no"));
    }
}
