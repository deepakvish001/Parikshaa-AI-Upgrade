import java.io.*;
import java.util.*;

public class Main {
    // Add every value of b, in order, to the end of a. The method gets the caller's list, so a changes.
    static void appendAll(ArrayList<Long> a, ArrayList<Long> b) {
        for (int i = 0; i < b.size(); i++) {
            a.add(b.get(i));  // viz: add
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<Long> a = new ArrayList<>();
        for (int i = 0; i < n; i++) a.add(in.nextLong());
        int m = in.nextInt();
        ArrayList<Long> b = new ArrayList<>();
        for (int i = 0; i < m; i++) b.add(in.nextLong());
        appendAll(a, b);
        StringBuilder out = new StringBuilder();
        out.append(a.size()).append('\n');
        for (int i = 0; i < a.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(a.get(i));
        }
        System.out.println(out);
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
