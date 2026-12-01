import java.io.*;
import java.util.*;

public class Main {
    // WRONG: the hand-written next permutation swaps a[i] and a[j] but forgets to reverse the
    // part after i. Each step still goes to a bigger row, so the loop ends, but it jumps over
    // many rows and the count is too small.
    static boolean nextPerm(int[] a) {
        int n = a.length;
        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        if (i < 0) return false;
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        int t = a[i]; a[i] = a[j]; a[j] = t;
        return true;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int d = (int) in.nval;
        int[] a = new int[n];
        for (int k = 0; k < n; k++) {
            in.nextToken();
            a[k] = (int) in.nval;
        }
        Arrays.sort(a);
        int count = 0;
        int[] best = null;
        do {
            boolean ok = true;
            for (int i = 0; i + 1 < n; i++)
                if (Math.abs(a[i] - a[i + 1]) < d) { ok = false; break; }
            if (ok) {
                count++;
                if (best == null) best = a.clone();
            }
        } while (nextPerm(a));
        StringBuilder out = new StringBuilder();
        out.append(count).append('\n');
        if (best == null) out.append("NONE");
        else for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(best[i]);
        System.out.println(out);
    }
}
