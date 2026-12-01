import java.io.*;
import java.util.*;

public class Main {
    static int slotsNeeded(String s) {
        // We never need the values themselves: only how many are on the stack.
        int height = 0;
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '+' || c == '-' || c == '*' || c == '/') {
                if (height < 2) {
                    return -1;  // viz: bad
                }
                // The operator pops two values and pushes one result.
                height -= 1;
            } else {
                height += 1;
                best = Math.max(best, height);  // viz: push
            }
        }
        if (height != 1) {
            return -1;  // viz: bad
        }
        int result = best;  // viz: done
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int r = slotsNeeded(in.next());
            out.append(r == -1 ? "INVALID" : String.valueOf(r)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() / in.nextInt() / in.nextLine().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    // The rest of the current line (after the last token read), or the next whole line.
    String nextLine() throws IOException {
        if (st != null && st.hasMoreTokens()) {
            StringBuilder sb = new StringBuilder(st.nextToken());
            while (st.hasMoreTokens()) sb.append(' ').append(st.nextToken());
            return sb.toString();
        }
        st = null;
        return br.readLine();
    }
}
