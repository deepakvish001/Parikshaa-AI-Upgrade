import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_TOKEN = 1000000;

    // A NEW list with the first copy of each token, in the order they first appear.
    // seen[x] is true once token x is in the answer. Boxes 0..MAX_TOKEN, so box 10^6 exists.
    static ArrayList<Long> firstCopies(ArrayList<Long> v) {
        boolean[] seen = new boolean[MAX_TOKEN + 1];
        ArrayList<Long> firsts = new ArrayList<>();
        for (int i = 0; i < v.size(); i++) {
            long x = v.get(i);
            if (seen[(int) x]) continue;  // viz: repeat
            seen[(int) x] = true;
            firsts.add(x);  // viz: first
        }
        return firsts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<Long> v = new ArrayList<>();
        for (int i = 0; i < n; i++) v.add(in.nextLong());
        ArrayList<Long> firsts = firstCopies(v);
        StringBuilder out = new StringBuilder();
        out.append(firsts.size()).append('\n');
        for (int i = 0; i < firsts.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(firsts.get(i));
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
