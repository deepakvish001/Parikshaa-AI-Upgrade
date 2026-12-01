import java.io.*;
import java.util.*;

public class Main {
    // Read numbers with in.nextLong() until the 0 marker. Return the numbers before the 0.
    static ArrayList<Long> readUntilZero(In in) throws IOException {
        ArrayList<Long> v = new ArrayList<>();
        // TODO: your code here
        return v;
    }

    // Return a new list with the values of v, from the last to the first.
    static ArrayList<Long> reversedList(ArrayList<Long> v) {
        ArrayList<Long> r = new ArrayList<>();
        // TODO: your code here
        return r;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        ArrayList<Long> v = readUntilZero(in);
        ArrayList<Long> r = reversedList(v);
        StringBuilder out = new StringBuilder();
        out.append(v.size()).append('\n');
        for (int i = 0; i < r.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(r.get(i));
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
