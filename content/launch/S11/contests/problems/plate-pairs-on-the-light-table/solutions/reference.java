import java.io.*;
import java.util.*;

public class Main {
    // Return the winner, a space, and the number of plates left.
    static String plateGame(String s) {
        char[] stack = new char[s.length()];
        int top = 0;
        int moves = 0;
        for (int i = 0; i < s.length(); i++) {
            char letter = s.charAt(i);
            if (top > 0 && stack[top - 1] == letter) {
                top--;  // viz: pop
                moves++;
            } else {
                stack[top++] = letter;  // viz: push
            }
        }
        return (moves % 2 == 1 ? "Tara " : "Kabir ") + top;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(plateGame(in.next()));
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
