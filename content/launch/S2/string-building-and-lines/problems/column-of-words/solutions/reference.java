import java.io.*;
import java.util.*;

public class Main {
    // Column j holds the j-th word of every line that has one, in line order.
    // Each word is added to its column once, so lines with few words cost little.
    static String columns(List<String> lines) {
        List<StringBuilder> cols = new ArrayList<>();
        for (String line : lines) {
            StringTokenizer st = new StringTokenizer(line);
            int j = 0;
            while (st.hasMoreTokens()) {
                String w = st.nextToken();
                if (j == cols.size()) {
                    cols.add(new StringBuilder(w));  // viz: new
                } else {
                    cols.get(j).append(' ').append(w);  // viz: add
                }
                j++;
            }
        }
        StringBuilder out = new StringBuilder();
        for (StringBuilder col : cols) out.append(col).append('\n');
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
