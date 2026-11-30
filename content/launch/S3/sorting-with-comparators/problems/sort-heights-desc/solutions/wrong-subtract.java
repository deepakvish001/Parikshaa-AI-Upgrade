import java.io.*;
import java.util.*;

public class Main {
    // Bug: the comparator returns y - x. With y = 2000000000 and x = -2000000000 the true difference is
    // 4000000000, which does not fit in an int; it wraps to a negative number, so the sort thinks y < x.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Integer[] h = new Integer[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            h[i] = (int) in.nval;
        }
        Arrays.sort(h, (x, y) -> y - x);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(h[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
