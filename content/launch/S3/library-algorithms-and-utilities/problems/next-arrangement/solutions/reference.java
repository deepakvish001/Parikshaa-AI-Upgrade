import java.io.*;
import java.util.*;

public class Main {
    // Java has no next_permutation, so we write it: O(n). Returns false (and leaves the row
    // sorted) when a was the last arrangement.
    static boolean nextArrangement(int[] a) {
        int n = a.length;
        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;     // >=, not >: equal codes belong to the falling suffix
        if (i < 0) {
            reverse(a, 0, n - 1);
            return false;
        }
        int j = n - 1;
        while (a[j] <= a[i]) j--;                   // rightmost code bigger than the pivot
        int t = a[i];
        a[i] = a[j];
        a[j] = t;
        reverse(a, i + 1, n - 1);                   // only the suffix, never the whole row
        return true;
    }

    static void reverse(int[] a, int lo, int hi) {
        while (lo < hi) {
            int t = a[lo];
            a[lo++] = a[hi];
            a[hi--] = t;
        }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        boolean moved = nextArrangement(a);                                    // viz: turn
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(a[k]);                                                  // viz: put
        }
        out.append('\n');
        if (!moved) out.append("WRAPPED\n");
        System.out.print(out);
    }
}
