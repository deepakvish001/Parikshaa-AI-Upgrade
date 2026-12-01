import java.io.*;
import java.util.*;
import java.util.concurrent.ThreadLocalRandom;

public class Main {
    static int[] a;

    static void swap(int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    // Sort a[lo..hi]: random pivot value, three-way split, recurse into the
    // smaller of the < part and the > part, loop on the bigger one.
    static void sort(int lo, int hi) {
        ThreadLocalRandom rng = ThreadLocalRandom.current();
        while (lo < hi) {
            int v = a[rng.nextInt(lo, hi + 1)];
            int lt = lo, i = lo, gt = hi;         // a[lo..lt-1] < v, a[lt..i-1] == v, a[gt+1..hi] > v
            while (i <= gt) {
                if (a[i] < v) swap(lt++, i++);
                else if (a[i] > v) swap(i, gt--);
                else i++;
            }
            if (lt - lo < hi - gt) { sort(lo, lt - 1); lo = gt + 1; }
            else { sort(gt + 1, hi); hi = lt - 1; }
        }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int n = (int) st.nval;
        a = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
        sort(0, n - 1);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }
}
