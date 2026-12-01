import java.util.*;

public class Main {
    // Worked example 3: subsets + quickselect. List the sums of all 2^n
    // subsets with pick/skip, then find the k-th smallest sum (k from 1).
    static long[] sums;
    static int count;

    static void allSums(int[] a, int i, long sum) {
        if (i == a.length) { sums[count++] = sum; return; }
        allSums(a, i + 1, sum + a[i]);   // pick a[i]
        allSums(a, i + 1, sum);          // skip a[i]
    }

    static long seed = 12345;
    static int nextRand(int bound) {     // a tiny fixed generator, same in C++
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return (int) (seed % bound);
    }

    static void swap(long[] v, int x, int y) { long t = v[x]; v[x] = v[y]; v[y] = t; }

    static long quickselect(long[] v, int k) {           // k-th smallest, k from 1
        int lo = 0, hi = v.length - 1, want = k - 1;
        while (true) {
            long p = v[lo + nextRand(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;                    // three-way split
            while (i <= gt) {
                if (v[i] < p) swap(v, lt++, i++);
                else if (v[i] > p) swap(v, i, gt--);
                else i++;
            }
            if (want < lt) hi = lt - 1;                      // keep the left side
            else if (want > gt) lo = gt + 1;                 // keep the right side
            else return p;                                   // inside the equal block
        }
    }

    static long kth(int[] a, int k) {
        sums = new long[1 << a.length];
        count = 0;
        allSums(a, 0, 0);
        return quickselect(sums, k);
    }

    public static void main(String[] args) {
        int[] small = {4, 1, 6};
        System.out.println("small: 3rd smallest sum " + kth(small, 3));
        int[] a = new int[16];
        for (int i = 0; i < 16; i++) a[i] = (i * 53 + 17) % 97 + 1;
        int total = 1 << a.length;
        System.out.println("16 items: " + total + " sums");
        System.out.println("k = 1: " + kth(a, 1));
        System.out.println("k = 1000: " + kth(a, 1000));
        System.out.println("median, k = " + total / 2 + ": " + kth(a, total / 2));
        System.out.println("k = " + total + ": " + kth(a, total));
    }
}
