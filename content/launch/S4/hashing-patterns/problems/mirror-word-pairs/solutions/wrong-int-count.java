import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of pairs in int. With 2 * 10^5 equal 1-letter slips the answer is
    // 19999900000, far above 2^31 - 1, and the int wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> seen = new HashMap<>();
        int pairs = 0;
        for (int j = 0; j < n; j++) {
            String w = in.next();
            String r = new StringBuilder(w).reverse().toString();
            pairs += seen.getOrDefault(r, 0);
            seen.merge(w, 1, Integer::sum);
        }
        System.out.println(pairs);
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
