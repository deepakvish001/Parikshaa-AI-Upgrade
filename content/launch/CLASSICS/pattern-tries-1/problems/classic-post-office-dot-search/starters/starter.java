import java.io.*;
import java.util.*;

public class Main {
    static class NameBook {

        void add(String word) {
            // TODO: your code here
        }

        boolean has(String pattern) {
            // TODO: your code here
            return false;
        }

    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        NameBook book = new NameBook();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            String text = in.next();
            if (op.equals("add")) book.add(text);
            else out.append(book.has(text) ? "yes" : "no").append('\n');
        }
        System.out.print(out);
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
