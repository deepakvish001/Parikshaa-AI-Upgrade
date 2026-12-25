import java.io.*;
import java.util.*;

public class Main {
    // Return the greatest length of a joined text with no repeated letter.
    static int longestPassword(String[] words) {
        int[] masks = new int[1 << words.length];
        int size = 1, best = 0;
        for (String word : words) {
            int bits = 0;
            boolean usable = true;
            for (int i = 0; i < word.length(); i++) {
                int bit = 1 << (word.charAt(i) - 'a');
                if ((bits & bit) != 0) usable = false;
                bits |= bit;
            }
            if (usable) {
                int old = size;
                for (int i = 0; i < old; i++) {
                    if ((masks[i] & bits) != 0) continue;
                    masks[size++] = masks[i] | bits;
                    best = Math.max(best, Integer.bitCount(masks[i] | bits));
                }
            }
            int now = size;  // viz: word
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(longestPassword(words));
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
