import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Set<Slip> seen = new HashSet<>();
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String member = in.next();
            String book = in.next();
            Slip slip = new Slip(member, book, in.nextInt());
            if (!seen.add(slip)) {
                out.append("copy\n");
                continue;
            }
            total += slip.fine();
            out.append(slip.member()).append(' ').append(slip.book()).append(' ').append(slip.fine()).append('\n');
        }
        out.append(total).append('\n');
        System.out.print(out);
    }
}

record Slip(String member, String book, int days) {
    @Override
    public boolean equals(Object o) {
        return o instanceof Slip && member.equals(((Slip) o).member) && book.equals(((Slip) o).book);
    }

    @Override
    public int hashCode() {
        return Objects.hash(member, book);
    }

    int fine() {
        return Math.max(0, days - 14) * 3;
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
