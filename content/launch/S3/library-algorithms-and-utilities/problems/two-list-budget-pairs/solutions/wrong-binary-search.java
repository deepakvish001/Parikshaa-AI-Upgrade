import java.io.*;
import java.util.*;

public class Main {
    // WRONG: decodes Arrays.binarySearch as if a found key were always the LAST copy. When
    // t - a is in B, binarySearch returns the index of SOME copy, so idx + 1 can miss the copies
    // after it. (A missing key is decoded right: -(idx + 1) is the insertion point.)
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        long[] A = new long[n], B = new long[m];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            A[i] = (long) in.nval;
        }
        for (int j = 0; j < m; j++) {
            in.nextToken();
            B[j] = (long) in.nval;
        }
        Arrays.sort(B);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            in.nextToken();
            long t = (long) in.nval;
            long total = 0;
            for (long a : A) {
                int idx = Arrays.binarySearch(B, t - a);
                total += idx >= 0 ? idx + 1 : -(idx + 1);
            }
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
