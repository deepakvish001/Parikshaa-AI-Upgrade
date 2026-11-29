import java.io.*;
import java.util.*;

public class Main {
    // Bug: floor(b) returns an Integer, and null when no price is <= b. Storing it straight in
    // an int unboxes it, and unboxing null throws a NullPointerException. The first sample has
    // a budget of 79, below every price, so the program crashes there.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        TreeSet<Integer> shelf = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            shelf.add((int) in.nval);
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int b = (int) in.nval;
            int best = shelf.floor(b);
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
