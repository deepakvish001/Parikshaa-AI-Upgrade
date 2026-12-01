import java.util.Arrays;

public class Main {
    static long steps = 0;

    static long seed = 11;
    static int rnd(int m) {                           // small fixed generator, same in C++ and Java
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static void swap(int[] a, int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    // Three-way select: put the value of sorted index idx at a[idx],
    // everything smaller before it and everything bigger after it. No recursion.
    static int select3(int[] a, int idx) {
        int lo = 0, hi = a.length - 1;
        while (true) {
            int v = a[lo + rnd(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {                         // Dutch national flag around v
                steps++;
                if (a[i] < v) swap(a, lt++, i++);
                else if (a[i] > v) swap(a, i, gt--);
                else i++;
            }
            if (idx < lt) hi = lt - 1;                // answer is among the smaller items
            else if (idx > gt) lo = gt + 1;           // answer is among the bigger items
            else return v;                            // idx falls in the block equal to v
        }
    }

    public static void main(String[] args) {
        int[] marks = {7, 9, 4, 9, 6, 7, 10, 3, 7, 9, 5, 8, 7, 2, 9, 6};
        int n = marks.length, k = 5;
        int cut = select3(marks, n - k);              // the k-th largest sits at index n - k
        int[] top = Arrays.copyOfRange(marks, n - k, n);
        Arrays.sort(top);                             // sort only the k winners, for display
        StringBuilder sb = new StringBuilder("top 5:");
        for (int t = top.length - 1; t >= 0; t--) sb.append(" ").append(top[t]);
        System.out.println("5th largest mark = " + cut);
        System.out.println(sb);

        int N = 200000;
        int[] big = new int[N];
        for (int t = 0; t < N; t++) big[t] = rnd(100);    // only 100 different values
        int[] s = big.clone();
        Arrays.sort(s);
        for (int kk : new int[] {1, 1000, 200000}) {
            int[] b = big.clone();
            steps = 0;
            int v = select3(b, N - kk);
            System.out.println("k = " + kk + ": " + v + (v == s[N - kk] ? " (sort agrees)" : " (WRONG)")
                + ", steps = " + steps);
        }
    }
}
