import java.io.*;
import java.util.*;

public class Main {
    // Strict > keeps the first word when two words are equally long.
    static String longestWord(String line) {
        StringTokenizer st = new StringTokenizer(line, " ");
        String best = "";
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            int n = w.length();  // viz: look
            if (n > best.length()) {
                best = w;  // viz: best
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        String best = longestWord(line);
        System.out.println(best + " " + best.length());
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
