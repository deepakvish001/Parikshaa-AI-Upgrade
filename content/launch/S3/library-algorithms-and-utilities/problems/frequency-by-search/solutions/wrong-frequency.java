import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): Collections.frequency(list, x) is correct, but it walks the whole list and
    // calls equals on every element. 2 calls per query on 2 * 10^5 amounts and 8 * 10^4 queries
    // are 3.2 * 10^10 comparisons of boxed Integers.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        List<Integer> a = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a.add((int) in.nval);
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int x = (int) in.nval;
            in.nextToken();
            int y = (int) in.nval;
            int cx = Collections.frequency(a, x), cy = Collections.frequency(a, y);
            out.append(cx + cy).append(cx > cy ? " YES\n" : " NO\n");
        }
        System.out.print(out);
    }
}
