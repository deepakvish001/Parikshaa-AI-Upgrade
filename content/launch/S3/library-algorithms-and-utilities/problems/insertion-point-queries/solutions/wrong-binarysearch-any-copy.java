import java.io.*;
import java.util.*;

public class Main {
    // Bug: trusts Arrays.binarySearch when x is present. With copies it returns the index of
    // SOME copy (often a middle one), not the first, so the insertion point is too big.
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
            if (r >= 0) out.append(r).append(" YES\n");
            else out.append(-r - 1).append(" NO\n");
        }
        System.out.print(out);
    }
}
