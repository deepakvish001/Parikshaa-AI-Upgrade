import java.io.*;
import java.util.*;

public class Main {
    // Wrong: split(" ") gives an empty piece for every extra space, and joining the pieces with " "
    // puts every space back, so the runs of spaces are kept.
    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        String[] parts = line.split(" ");
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) out.append(' ');
            out.append(parts[i].toLowerCase());
        }
        System.out.println(out);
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
