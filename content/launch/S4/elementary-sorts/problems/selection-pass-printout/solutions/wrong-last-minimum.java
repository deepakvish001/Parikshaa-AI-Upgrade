import java.io.*;
import java.util.*;

public class Main {
    // Bug: a[j] <= a[m] keeps moving m to a later jar of the same weight, so on a tie the RIGHTMOST lightest jar
    // is picked. The final shelf is the same, but some lines in between are different.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n - 1; i++) {
            int m = i;
            for (int j = i + 1; j < n; j++) {
                if (a[j] <= a[m]) m = j;
            }
            int t = a[i]; a[i] = a[m]; a[m] = t;
            for (int k = 0; k < n; k++) {
                if (k > 0) out.append(' ');
                out.append(a[k]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
