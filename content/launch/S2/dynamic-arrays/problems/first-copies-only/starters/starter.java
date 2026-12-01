import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_TOKEN = 1000000;

    // Return a NEW list with the first copy of each token, in the order they first appear.
    // Tip: a boolean[] seen of MAX_TOKEN + 1 boxes tells you if a token is already in the answer.
    static ArrayList<Long> firstCopies(ArrayList<Long> v) {
        ArrayList<Long> firsts = new ArrayList<>();
        // TODO: your code here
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
