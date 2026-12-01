import java.io.*;
import java.util.*;

public class Main {
    // WRONG: 2 pointers on int arrays. Each cost fits in an int, but a[i] + b[j] can reach
    // 4 * 10^9. The int sum wraps to a negative number, looks small, and pairs over the budget
    // are counted.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        for (int j = 0; j < m; j++) {
            in.nextToken();
            b[j] = (int) in.nval;
        }
        Arrays.sort(a);
        Arrays.sort(b);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            in.nextToken();
            long t = (long) in.nval;
            long total = 0;
            int j = m - 1;
            for (int i = 0; i < n; i++) {
                while (j >= 0 && a[i] + b[j] > t) j--;
                total += j + 1;
            }
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
