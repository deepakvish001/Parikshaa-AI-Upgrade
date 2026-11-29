import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int k = (int) in.nval;
        // The circle is an ArrayDeque: the front is the child who is counted next.
        // pollFirst and addLast are both O(1) (amortised), so 1 counted child costs O(1).
        ArrayDeque<Integer> circle = new ArrayDeque<>(n);
        for (int i = 1; i <= n; i++) circle.addLast(i);
        StringBuilder out = new StringBuilder();
        while (!circle.isEmpty()) {
            for (int c = 1; c < k; c++) {
                int child = circle.pollFirst();
                circle.addLast(child);   // viz: pass
            }
            int child = circle.pollFirst();
            out.append(child).append(' ');   // viz: leave
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
