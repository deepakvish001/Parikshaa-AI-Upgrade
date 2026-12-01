import java.io.*;
import java.util.*;

public class Main {
    static String typeMessage(String keys) {
        // The message is a stack of characters in a char array with a size counter.
        char[] msg = new char[keys.length()];
        int size = 0;
        for (int i = 0; i < keys.length(); i++) {
            char ch = keys.charAt(i);
            if (ch == '<') {
                if (size > 0) size--;  // backspace; on an empty message nothing happens
                int n = size;  // viz: back
            } else if (ch == '^') {
                // Delete the last word: first the spaces at the end, then the letters back to a space.
                // Each character is popped at most once, so the whole message costs O(len(keys)).
                while (size > 0 && msg[size - 1] == '_') size--;
                while (size > 0 && msg[size - 1] != '_') size--;
                int n = size;  // viz: word
            } else {
                msg[size++] = ch;  // a letter or a space
            }
        }
        String text = new String(msg, 0, size);  // viz: done
        return text;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String text = typeMessage(in.next());
            out.append(text.isEmpty() ? "EMPTY" : text).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
