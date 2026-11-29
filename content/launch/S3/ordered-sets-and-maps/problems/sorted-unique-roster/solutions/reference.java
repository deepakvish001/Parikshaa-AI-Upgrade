import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        // TreeSet<String> keeps each name once, sorted by compareTo (dictionary order).
        // add and remove are O(log n); remove of a missing name just returns false.
        TreeSet<String> roster = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("show")) {
                // A for-each loop over a TreeSet goes from the smallest name to the largest.
                String line = roster.isEmpty() ? "EMPTY" : String.join(" ", roster);
                out.append(line).append('\n');                                 // viz: show
                continue;
            }
            String name = st.nextToken();
            if (op.equals("add")) {
                roster.add(name);                                              // viz: add
            } else {
                roster.remove(name);                                           // viz: drop
            }
        }
        System.out.print(out);
    }
}
