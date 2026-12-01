import java.io.*;
import java.util.*;

// Wrong: cuts the tweet into words with StringTokenizer and joins them back with one space,
// so two spaces in a row come out as one.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringTokenizer words = new StringTokenizer(in.nextLine(), " ");
        StringBuilder kept = new StringBuilder();
        long removed = 0;
        boolean first = true;
        while (words.hasMoreTokens()) {
            String w = words.nextToken();
            if (!first) kept.append(' ');
            first = false;
            for (int i = 0; i < w.length(); i++) {
                char c = w.charAt(i);
                if ("aeiouAEIOU".indexOf(c) >= 0) removed++;
                else kept.append(c);
            }
        }
        System.out.print(kept + "\n" + removed + "\n");
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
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
