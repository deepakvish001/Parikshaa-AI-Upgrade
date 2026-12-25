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
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
