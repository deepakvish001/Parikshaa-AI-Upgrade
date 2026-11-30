import java.io.*;
import java.util.*;

public class Main {
    // Return the whole output as one string: the length of every line, one per line,
    // then the longest line itself (the first one on a tie). End every line with '\n'.
    // A line can be empty, and spaces count as characters.
    static String buildReport(List<String> lines) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = Integer.parseInt(in.nextLine().trim());
        List<String> lines = new ArrayList<>();
        for (int k = 0; k < n; k++) {
            String line = in.nextLine();
            lines.add(line == null ? "" : line);
        }
        System.out.print(buildReport(lines));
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
