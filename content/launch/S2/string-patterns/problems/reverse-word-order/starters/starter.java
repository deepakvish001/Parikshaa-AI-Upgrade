import java.io.*;
import java.util.*;

public class Main {
    // Return the words of line from the last to the first, with exactly one space between two words
    // and no space at the start or the end. The line can have extra spaces anywhere.
    static String reverseWords(String line) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        System.out.println(reverseWords(line));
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
