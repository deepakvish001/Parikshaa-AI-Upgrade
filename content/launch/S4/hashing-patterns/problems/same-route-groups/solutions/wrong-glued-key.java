import java.io.*;
import java.util.*;

public class Main {
    // Bug: builds the key from the sorted distinct stops with no separator, so the sets {1, 23}
    // and {123} both become "123" and are wrongly put in 1 group.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> groups = new HashMap<>();
        int best = 0;
        for (int t = 0; t < n; t++) {
            int k = in.nextInt();
            int[] stops = new int[k];
            for (int i = 0; i < k; i++) stops[i] = in.nextInt();
            Arrays.sort(stops);
            StringBuilder key = new StringBuilder();
            for (int i = 0; i < k; i++) {
                if (i > 0 && stops[i] == stops[i - 1]) continue;
                key.append(stops[i]);
            }
            best = Math.max(best, groups.merge(key.toString(), 1, Integer::sum));
        }
        System.out.println(groups.size() + " " + best);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
