import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Integer[] h = new Integer[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            h[i] = (int) in.nval;
        }
        // Integer.compare(y, x) is negative when y < x, so the larger value comes first.
        // It compares, it does not subtract: y - x can pass 2^31 - 1 and wrap around.
        Arrays.sort(h, (x, y) -> Integer.compare(y, x));                       // viz: sorted
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(h[i]);                                                  // viz: put
        }
        out.append('\n');
        System.out.print(out);
    }
}
