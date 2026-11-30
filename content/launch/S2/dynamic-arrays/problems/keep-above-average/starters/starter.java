import java.io.*;
import java.util.*;

public class Main {
    // Return a NEW list with the values strictly above the average, in the same order.
    // Tip: compare x * n with the total instead of dividing.
    static ArrayList<Long> aboveAverage(ArrayList<Long> v) {
        ArrayList<Long> above = new ArrayList<>();
        // TODO: your code here
        return above;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<Long> v = new ArrayList<>();
        for (int i = 0; i < n; i++) v.add(in.nextLong());
        ArrayList<Long> above = aboveAverage(v);
        StringBuilder out = new StringBuilder();
        out.append(above.size()).append('\n');
        for (int i = 0; i < above.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(above.get(i));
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
