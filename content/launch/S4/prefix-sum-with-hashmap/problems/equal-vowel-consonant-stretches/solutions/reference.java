import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // bal = vowels minus consonants in s[0..i]. A chunk s[l..r] is smooth exactly when the
        // balance after r equals the balance before l, so we count earlier equal balances.
        // count[b] = how many prefixes so far have balance b; the empty prefix has balance 0.
        HashMap<Integer, Long> count = new HashMap<>(2 * n + 1);
        count.put(0, 1L);
        int bal = 0;
        long total = 0;  // up to about 10^10: long
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
                bal += 1;
            } else {
                bal -= 1;
            }
            long c = count.getOrDefault(bal, 0L);
            if (c > 0) {
                // each earlier prefix with the same balance starts 1 smooth chunk ending at i
                total += c;  // viz: match
            }
            // store this prefix only after counting, so the empty chunk is never counted
            count.put(bal, c + 1);  // viz: store
        }
        System.out.println(total);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
