import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // How many copies of each word we can still cut out of the newspaper.
        HashMap<String, Integer> have = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String w = in.next();
            have.merge(w, 1, Integer::sum);  // viz: stock
        }
        int m = in.nextInt();
        // Cut the headline words in order; the first word with no copy left is the missing one.
        for (int j = 0; j < m; j++) {
            String w = in.next();
            int left = have.getOrDefault(w, 0);
            if (left == 0) {
                String missing = w;  // viz: short
                System.out.println("NO " + missing);
                return;
            }
            have.put(w, left - 1);  // viz: use
        }
        System.out.println("YES");
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
