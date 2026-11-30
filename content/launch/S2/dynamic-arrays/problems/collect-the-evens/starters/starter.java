import java.io.*;
import java.util.*;

public class Main {
    // Return a NEW list with the even values of v, in the same order.
    static ArrayList<Long> collectEvens(ArrayList<Long> v) {
        ArrayList<Long> evens = new ArrayList<>();
        // TODO: your code here
        return evens;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<Long> v = new ArrayList<>();
        for (int i = 0; i < n; i++) v.add(in.nextLong());
        ArrayList<Long> evens = collectEvens(v);
        StringBuilder out = new StringBuilder();
        out.append(evens.size()).append('\n');
        for (int i = 0; i < evens.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(evens.get(i));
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
