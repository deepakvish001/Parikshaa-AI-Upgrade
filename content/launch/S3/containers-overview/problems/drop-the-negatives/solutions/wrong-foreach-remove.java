import java.io.*;
import java.util.*;

public class Main {
    // Bug: removes from the ArrayList inside a for-each loop over the same list. The hidden iterator
    // notices the change and throws ConcurrentModificationException on its next step.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        ArrayList<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a.add((int) in.nval);
        }
        int removed = 0;
        for (Integer x : a) {
            if (x < 0) {
                a.remove(x);
                removed++;
            }
        }
        StringBuilder out = new StringBuilder();
        if (a.isEmpty()) out.append("NONE");
        for (int i = 0; i < a.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(a.get(i));
        }
        out.append('\n').append(removed).append('\n');
        System.out.print(out);
    }
}
