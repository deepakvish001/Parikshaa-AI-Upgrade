import java.io.*;
import java.util.*;

public class Main {
    // Return the largest product of lengths of two words with no common letter.
    static int bestPair(String[] words) {
        int n = words.length;
        int[] masks = new int[n];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < words[i].length(); k++) masks[i] |= 1 << (words[i].charAt(k) - 'a');
        int best = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < i; j++) {
                if ((masks[i] & masks[j]) == 0) best = Math.max(best, words[i].length() * words[j].length());  // viz: pair
            }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(bestPair(words));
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
