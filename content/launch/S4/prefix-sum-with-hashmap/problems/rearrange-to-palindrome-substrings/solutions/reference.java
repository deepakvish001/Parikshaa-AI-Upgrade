import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
        // seen[mask]: how many prefixes so far had this mask; the empty prefix has mask 0.
        HashMap<Integer, Integer> seen = new HashMap<>(2 * n + 2);
        seen.put(0, 1);
        int mask = 0;
        long total = 0;   // up to n (n + 1) / 2, about 2 * 10^10: needs 64 bits
        for (int i = 0; i < n; i++) {
            mask ^= 1 << (s.charAt(i) - 'a');
            long same = seen.getOrDefault(mask, 0);   // stretches with every letter even
            long one_odd = 0;
            for (int b = 0; b < 26; b++) {
                one_odd += seen.getOrDefault(mask ^ (1 << b), 0);   // stretches with exactly 1 odd letter
            }
            total += same + one_odd;   // viz: add
            seen.merge(mask, 1, Integer::sum);
        }
        System.out.println(total);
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
