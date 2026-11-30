import java.io.*;
import java.util.*;

public class Main {
    // Bug: decodes a negative result of Arrays.binarySearch as -r. The result is
    // -(insertion point) - 1, so -r is the insertion point PLUS 1. (Walking left to the first
    // copy is right, though slow when 1 score has very many copies.)
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int x = (int) in.nval;
            int r = Arrays.binarySearch(a, x);
            if (r >= 0) {
                while (r > 0 && a[r - 1] == x) r--;
                out.append(r).append(" YES\n");
            } else {
                out.append(-r).append(" NO\n");
            }
        }
        System.out.print(out);
    }
}
