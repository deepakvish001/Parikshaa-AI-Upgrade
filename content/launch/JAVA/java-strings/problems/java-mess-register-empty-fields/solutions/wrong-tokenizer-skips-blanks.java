import java.io.*;
import java.util.*;

public class Main {
    static String[] fields(String row, String mark) {
        StringTokenizer st = new StringTokenizer(row, mark);
        String[] boxes = new String[st.countTokens()];
        for (int i = 0; i < boxes.length; i++) boxes[i] = st.nextToken();
        return boxes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String word = in.next();
            String[] boxes = fields(word.substring(1), word.substring(0, 1));
            out.append(boxes.length).append(' ');
            for (String box : boxes) out.append('[').append(box).append(']');
            out.append('\n');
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
