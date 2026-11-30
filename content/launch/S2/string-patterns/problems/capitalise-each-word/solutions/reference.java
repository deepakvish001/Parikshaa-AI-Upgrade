import java.io.*;
import java.util.*;

public class Main {
    // A letter starts a word when it is at index 0 or right after a space.
    static String capitaliseWords(String line) {
        char[] s = line.toCharArray();
        for (int i = 0; i < s.length; i++) {
            if (i == 0 || s[i - 1] == ' ') {
                s[i] = Character.toUpperCase(s[i]);  // viz: up
            }
        }
        return new String(s);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        System.out.println(capitaliseWords(line));
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
