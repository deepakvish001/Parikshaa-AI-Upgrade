import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        // Ids are at most 10^9, so StreamTokenizer's double holds them exactly.
        // HashSet<Integer> boxes each id; the set keeps each id once.
        HashSet<Integer> seen = new HashSet<>(2 * n);
        int repeats = 0;
        for (int i = 1; i <= n; i++) {
            in.nextToken();
            int v = (int) in.nval;
            if (seen.contains(v)) {
                repeats++;                                                     // viz: again
            } else {
                seen.add(v);                                                   // viz: new
            }
        }
        int answer = seen.size();                                              // viz: answer
        StringBuilder out = new StringBuilder();
        out.append(answer).append('\n');
        System.out.print(out);
    }
}
