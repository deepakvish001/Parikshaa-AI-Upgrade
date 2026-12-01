import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> seen = new HashMap<>();   // word -> earlier slips with this word
        long pairs = 0;   // up to n(n-1)/2, about 2 * 10^10: needs 64 bits
        for (int j = 0; j < n; j++) {
            String w = in.next();
            String r = new StringBuilder(w).reverse().toString();
            // Count first, then add slip j, so a palindrome never pairs with itself.
            pairs += seen.getOrDefault(r, 0);   // viz: look
            seen.merge(w, 1, Integer::sum);   // viz: add
        }
        System.out.println(pairs);
    }
}

// Reads tokens fast. You call in.next() for a word and in.nextInt() / in.nextLong() for numbers.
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
