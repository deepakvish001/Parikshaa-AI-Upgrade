import java.io.*;
import java.util.*;

// Mistake: for odd n it writes 1, 2, -3 and then starts the pairs from 1 again, so values repeat:
// for n = 5 it prints 1 2 -3 1 -1, where 1 appears twice.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            if (n == 1) {
                out.append("-1\n");
                continue;
            }
            List<Integer> vals = new ArrayList<>();
            if (n % 2 == 1) vals.addAll(Arrays.asList(1, 2, -3));
            int k = 1;
            while (vals.size() < n) {
                vals.add(k);
                vals.add(-k);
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
