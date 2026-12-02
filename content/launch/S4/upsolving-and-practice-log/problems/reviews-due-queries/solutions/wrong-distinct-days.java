import java.io.*;
import java.util.*;

// Bug: keeps the review days in a TreeSet, so 2 reviews on the same day count as 1.
// It counts busy days, not reviews.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        TreeSet<Long> days = new TreeSet<>();
        for (int i = 0; i < m; i++) {
            long d = in.nextLong();
            days.add(d + 1); days.add(d + 3); days.add(d + 7); days.add(d + 21);
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long l = in.nextLong(), r = in.nextLong();
            out.append(days.subSet(l, true, r, true).size()).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
