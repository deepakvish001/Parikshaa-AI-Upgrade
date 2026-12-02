import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            if (n == 1) {
                // 1 entry that is not 0 can never add up to 0.
                out.append("-1\n");  // viz: impossible
                continue;
            }
            List<Integer> vals = new ArrayList<>();
            int k = 1;
            if (n % 2 == 1) {
                // Odd n: 3 entries that cancel, then the rest in +k, -k pairs above 3.
                vals.addAll(Arrays.asList(1, 2, -3));  // viz: triple
                k = 4;
            }
            while (vals.size() < n) {
                vals.add(k);
                vals.add(-k);  // viz: pair
                k++;
            }
            for (int i = 0; i < n; i++) out.append(vals.get(i)).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
