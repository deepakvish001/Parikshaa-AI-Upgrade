import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        // Prices are at most 10^9, so StreamTokenizer's double holds them exactly.
        TreeSet<Integer> shelf = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            shelf.add((int) in.nval);
        }
        int kinds = shelf.size();                                              // viz: build
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int b = (int) in.nval;
            // floor(b) is the largest price <= b, or null when there is none. Keep it as an
            // Integer and test for null before using it as an int.
            Integer best = shelf.floor(b);
            if (best == null) {
                out.append("NONE\n");                                          // viz: none
            } else {
                out.append(best.intValue()).append('\n');                      // viz: found
            }
        }
        System.out.print(out);
    }
}
