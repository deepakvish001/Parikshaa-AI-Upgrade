import java.io.*;
import java.util.*;

public class Main {
    // Walk every index of the text. Capital and small letters are different characters.
    static int countChar(String text, char c) {
        int count = 0;
        for (int i = 0; i < text.length(); i++) {
            if (text.charAt(i) == c) {
                count++;  // viz: hit
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String text = in.line();
        char c = in.line().trim().charAt(0);
        int answer = countChar(text, c);
        System.out.println(answer);  // viz: print
    }
}

// Reads input fast. You only call in.line() here: it gives one whole line, spaces included.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String line() throws IOException { return br.readLine(); }
}
