import java.io.*;
import java.util.*;

public class Main {
    // Return the letter at position m of the message after k rounds.
    static char signalLetter(int k, int m) {
        boolean flipped = false;
        while (true) {
            int middle = 1 << (k - 1);
            if (m == middle) break;  // viz: round
            if (m > middle) {
                m -= middle;
                flipped = !flipped;
            }
            k--;
        }
        char letter = (char) ('a' + k - 1);
        return flipped ? Character.toUpperCase(letter) : letter;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        System.out.println(signalLetter(k, m));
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
