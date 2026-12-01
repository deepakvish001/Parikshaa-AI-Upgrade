import java.io.*;
import java.util.*;

public class Main {
    // Every method must be O(1) (amortised): undo and redo of a long delete must not move every letter.

    // Add the letter c at the end of the text. This is an edit: it clears the redo list.
    static void typeChar(char c) {
        // TODO: your code here
    }

    // Delete the last k letters (all of them if the text is shorter). If the text is empty, do nothing.
    static void deleteLast(long k) {
        // TODO: your code here
    }

    // Undo the newest edit that is not undone yet (if any).
    static void undo() {
        // TODO: your code here
    }

    // Redo the newest undone edit (if any).
    static void redo() {
        // TODO: your code here
    }

    // Return the p-th letter of the text (from 1), or '-' if the text is shorter than p.
    static char charAt(long p) {
        // TODO: your code here
        return '-';
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads tokens fast. You only call in.nextInt() / in.nextLong() / in.next().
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
