import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
        // first[mask]: the first index where the prefix had this mask; -1 stands for the empty prefix.
        HashMap<Integer, Integer> first = new HashMap<>(2 * n + 2);
        first.put(0, -1);
        int mask = 0, best = 0;
        for (int i = 0; i < n; i++) {
            mask ^= 1 << (s.charAt(i) - 'a');
            Integer seen = first.get(mask);
            if (seen != null) {
                int start = seen;
                if (i - start > best) {
                    best = i - start;   // viz: record
                }
            } else {
                first.put(mask, i);   // viz: new
            }
        }
        System.out.println(best);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
