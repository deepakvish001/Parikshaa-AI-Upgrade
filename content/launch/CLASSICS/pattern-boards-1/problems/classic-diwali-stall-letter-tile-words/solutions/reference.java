import java.io.*;
import java.util.*;

public class Main {
    static int lay(int[] left) {
        int total = 0;
        for (int i = 0; i < 26; i++) {
            if (left[i] == 0) continue;
            left[i]--;
            total += 1 + lay(left);  // viz: word
            left[i]++;
        }
        return total;
    }

    // Return how many different non-empty words the tiles can lay.
    static int countWords(String tiles) {
        int[] left = new int[26];
        for (char c : tiles.toCharArray()) left[c - 'A']++;
        return lay(left);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) System.out.println(countWords(in.next()));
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
