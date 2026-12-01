import java.io.*;
import java.util.*;

public class Main {
    static int seatAll(String[] names, int depth, StringBuilder lines) {
        int n = names.length;
        if (depth == n) {
            for (int k = 0; k < n; k++) {
                if (k > 0) lines.append(' ');
                lines.append(names[k]);
            }
            lines.append('\n');
            return 1;
        }
        int ways = 0;
        // Wrong: the swap method. It lists every order exactly once, but not in the asked order:
        // after swapping, the guests behind the chair are no longer in input order.
        for (int g = depth; g < n; g++) {
            String t = names[depth]; names[depth] = names[g]; names[g] = t;
            ways += seatAll(names, depth + 1, lines);
            t = names[depth]; names[depth] = names[g]; names[g] = t;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        for (int i = 0; i < n; i++) names[i] = in.next();
        StringBuilder lines = new StringBuilder();
        int count = seatAll(names, 0, lines);
        lines.append(count).append('\n');
        System.out.print(lines);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
