import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest marks to insert.
    static int fewestMarks(String log) {
        int open = 0, added = 0, i = 0;
        while (i < log.length()) {
            if (log.charAt(i) == '(') {
                open++;  // viz: out
                i++;
                continue;
            }
            if (i + 1 < log.length() && log.charAt(i + 1) == ')') {
                i += 2;
            } else {
                added++;
                i++;
            }
            if (open > 0) open--;  // viz: back
            else added++;
        }
        return added + 2 * open;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(fewestMarks(in.next()));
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
