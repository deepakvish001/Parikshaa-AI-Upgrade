import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        ArrayList<Integer> a = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a.add((int) in.nval);
        }
        // removeIf walks the list once and closes the gaps once: O(n). Removing inside a for-each
        // throws ConcurrentModificationException; Iterator.remove is safe but shifts the tail every time.
        a.removeIf(x -> x < 0);                                                // viz: keep
        int removed = n - a.size();                                            // viz: drop
        StringBuilder out = new StringBuilder();
        if (a.isEmpty()) out.append("NONE");
        for (int i = 0; i < a.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(a.get(i));
        }
        out.append('\n').append(removed).append('\n');                         // viz: answer
        System.out.print(out);
    }
}
