import java.io.*;
import java.util.*;

// Mistake: the usual loop "for (s = m; s > 0; s = (s - 1) & m)" stops as soon as s becomes 0,
// so the empty submask 0 is never printed, and the count is 1 too small.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int m = in.nextInt();
            StringBuilder line = new StringBuilder();
            int count = 0;
            for (int s = m; s > 0; s = (s - 1) & m) {
                if (count > 0) line.append(' ');
                line.append(s);
                count++;
            }
            out.append(count).append('\n').append(line).append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
