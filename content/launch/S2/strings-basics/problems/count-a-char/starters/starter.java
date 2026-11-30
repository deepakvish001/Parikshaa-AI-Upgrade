import java.io.*;
import java.util.*;

public class Main {
    // Return how many times the character c appears in text (case-sensitive).
    static int countChar(String text, char c) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String text = in.line();
        char c = in.line().trim().charAt(0);
        System.out.println(countChar(text, c));
    }
}

// Reads input fast. You only call in.line() here: it gives one whole line, spaces included.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String line() throws IOException { return br.readLine(); }
}
