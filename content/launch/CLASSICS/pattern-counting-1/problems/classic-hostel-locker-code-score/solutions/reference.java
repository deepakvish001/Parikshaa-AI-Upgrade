import java.io.*;
import java.util.*;

public class Main {
    // Return {placed, misplaced}.
    static int[] scoreGuess(String secret, String guess) {
        int[] balance = new int[10];
        int placed = 0, misplaced = 0;
        for (int i = 0; i < secret.length(); i++) {
            int s = secret.charAt(i) - '0', g = guess.charAt(i) - '0';
            if (s == g) {
                placed++;  // viz: hit
            } else {
                if (balance[s] < 0) misplaced++;
                balance[s]++;
                if (balance[g] > 0) misplaced++;
                balance[g]--;  // viz: miss
            }
        }
        return new int[] {placed, misplaced};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String secret = in.next();
        String guess = in.next();
        int[] answer = scoreGuess(secret, guess);
        System.out.println(answer[0] + " " + answer[1]);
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
