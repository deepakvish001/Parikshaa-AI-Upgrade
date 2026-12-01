import java.io.*;
import java.util.*;

public class Main {
    // Bug: 1 loop that runs while either list has numbers, but the test reads a[i] and b[j] before
    // it checks whether a list is used up. As soon as 1 list is used up, a[n] or b[m] is read:
    // ArrayIndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        int[] a = new int[n];
        int[] b = new int[m];
        for (int k = 0; k < n; k++) {
            in.nextToken();
            a[k] = (int) in.nval;
        }
        for (int k = 0; k < m; k++) {
            in.nextToken();
            b[k] = (int) in.nval;
        }
        StringBuilder out = new StringBuilder();
        int i = 0, j = 0;
        while (i < n || j < m) {
            if (a[i] <= b[j] || j == m) out.append(a[i++]).append(' ');
            else out.append(b[j++]).append(' ');
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
