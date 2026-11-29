import java.io.*;
import java.util.*;

public class Main {
    // The length of every line, one per line, then the longest line (the first one on a tie).
    static String buildReport(List<String> lines) {
        StringBuilder out = new StringBuilder();
        String best = "";
        for (String line : lines) {
            int size = line.length();  // viz: length
            out.append(size).append('\n');
            if (size > best.length()) {
                best = line;  // viz: best
            }
        }
        out.append(best).append('\n');
        return out.toString();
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
