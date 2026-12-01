import java.io.*;
import java.util.*;

public class Main {
    // Backspace lowers the size even when the message is already empty, so the size goes
    // negative and the next letter is written at index -1: ArrayIndexOutOfBoundsException.
    static String typeMessage(String keys) {
        char[] msg = new char[keys.length()];
        int size = 0;
        for (int i = 0; i < keys.length(); i++) {
            char ch = keys.charAt(i);
            if (ch == '<') {
                size--;
            } else if (ch == '^') {
                while (size > 0 && msg[size - 1] == '_') size--;
                while (size > 0 && msg[size - 1] != '_') size--;
            } else {
                msg[size++] = ch;
            }
        }
        return new String(msg, 0, size);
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
