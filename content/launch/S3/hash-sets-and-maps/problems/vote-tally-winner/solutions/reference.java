import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        // merge(name, 1, Integer::sum) puts 1 for a new name and adds 1 otherwise.
        HashMap<String, Integer> count = new HashMap<>(2 * n);
        for (int i = 1; i <= n; i++) {
            String name = br.readLine().trim();
            count.merge(name, 1, Integer::sum);                                // viz: vote
        }
        // HashMap's order is not defined, so the tie rule is part of the comparison.
        String best = null;
        int best_c = 0;
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            String name = e.getKey();
            int c = e.getValue();
            if (c > best_c || (c == best_c && name.compareTo(best) < 0)) {
                best = name; best_c = c;                                       // viz: lead
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(best_c).append('\n');
        System.out.print(out);
    }
}
