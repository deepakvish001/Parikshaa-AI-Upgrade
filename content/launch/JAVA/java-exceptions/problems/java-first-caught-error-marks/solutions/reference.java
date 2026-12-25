import java.io.*;
import java.util.*;

public class Main {
    static String readMark(String word) {
        try {
            int mark = Integer.parseInt(word);
            return "mark " + mark;
        } catch (NumberFormatException e) {
            return "skip " + word;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String line = readMark(in.next());
            out.append(line).append('\n');
            if (line.startsWith("mark ")) total += Long.parseLong(line.substring(5));
        }
        out.append("total ").append(total);
        System.out.println(out);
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
