import java.io.*;
import java.util.*;

public class Main {
    // StringTokenizer treats any run of spaces as one gap, so every token is one real word.
    static int countWords(String line) {
        StringTokenizer st = new StringTokenizer(line, " ");
        int count = 0;
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            count++;  // viz: word
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        System.out.println(countWords(line));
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
