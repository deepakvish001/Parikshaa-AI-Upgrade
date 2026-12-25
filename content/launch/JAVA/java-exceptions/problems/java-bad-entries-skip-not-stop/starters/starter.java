import java.io.*;
import java.util.*;

public class Main {
    static List<String> enter(String[] lines, long[] paid) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int rooms = in.nextInt();
        String[] lines = new String[n];
        for (int i = 0; i < n; i++) lines[i] = in.next();
        long[] paid = new long[rooms + 1];
        List<String> errors = enter(lines, paid);
        StringBuilder out = new StringBuilder();
        for (String s : errors) out.append(s).append('\n');
        out.append("accepted ").append(n - errors.size()).append('\n');
        long total = 0;
        for (long x : paid) total += x;
        out.append("total ").append(total).append('\n');
        out.append("rooms");
        for (int r = 1; r <= rooms; r++) out.append(' ').append(paid[r]);
        System.out.println(out);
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
