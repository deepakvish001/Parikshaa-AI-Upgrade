import java.io.*;
import java.util.*;

public class Main {
    // Return the whole output as one string. Let m be the most words in any line.
    // Output line j (j = 1..m) has the j-th word of every line that has one, in line order,
    // with single spaces between them. Words in a line can be split by many spaces.
    // End every output line with '\n'.
    static String columns(List<String> lines) {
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
        System.out.print(columns(lines));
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
