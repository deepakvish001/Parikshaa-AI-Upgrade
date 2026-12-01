import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): the distinct list is right, but every query calls list.indexOf(x), which walks
    // the list from the front. A missing value is compared with all d values: 7 * 10^4 queries
    // on 7 * 10^4 values are about 4.9 * 10^9 comparisons of boxed Integers.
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
        Arrays.sort(a);
        List<Integer> vals = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (vals.isEmpty() || vals.get(vals.size() - 1) != a[i]) vals.add(a[i]);
        }
        StringBuilder out = new StringBuilder();
        out.append(vals.size()).append('\n');
        for (int i = 0; i < vals.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(vals.get(i));
        }
        out.append('\n');
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int i = vals.indexOf((int) in.nval);
            out.append(i >= 0 ? String.valueOf(i + 1) : "ABSENT").append('\n');
        }
        System.out.print(out);
    }
}
