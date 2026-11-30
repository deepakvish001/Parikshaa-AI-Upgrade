import java.io.*;
import java.util.*;

public class Main {
    // Java has no nextPermutation, so we write it: the same 4 steps as C++.
    // 1. find the last i with a[i] < a[i + 1]; if there is none, a is the last arrangement.
    // 2. find the last j with a[j] > a[i].  3. swap them.  4. reverse everything after i.
    static boolean nextPerm(int[] a) {
        int n = a.length;
        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        if (i < 0) return false;
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        int t = a[i]; a[i] = a[j]; a[j] = t;
        for (int l = i + 1, r = n - 1; l < r; l++, r--) {
            t = a[l]; a[l] = a[r]; a[r] = t;
        }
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
        // Sort first: the walk must start at the smallest arrangement to see all of them.
        Arrays.sort(a);                                                        // viz: start
        int count = 0;
        int[] best = null;
        do {
            boolean ok = true;
            for (int i = 0; i + 1 < n; i++) {
                if (Math.abs(a[i] - a[i + 1]) < d) {
                    ok = false;
                    break;                                                     // viz: bad
                }
            }
            if (ok) {
                count++;                                                       // viz: good
                if (best == null) {
                    best = a.clone();                                          // viz: first
                }
            }
        } while (nextPerm(a));
        StringBuilder line = new StringBuilder();
        if (best == null) line.append("NONE");
        else for (int i = 0; i < n; i++) line.append(i > 0 ? " " : "").append(best[i]);
        String out = count + "\n" + line + "\n";                               // viz: answer
        System.out.print(out);
    }
}
