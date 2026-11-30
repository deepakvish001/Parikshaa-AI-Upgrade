import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the seen array has 10^6 boxes, numbered 0..999999. Token 1000000 needs box
    // 1000000, which does not exist, so Java throws ArrayIndexOutOfBoundsException.
    static ArrayList<Long> firstCopies(ArrayList<Long> v) {
        boolean[] seen = new boolean[1000000];
        ArrayList<Long> firsts = new ArrayList<>();
        for (int i = 0; i < v.size(); i++) {
            long x = v.get(i);
            if (seen[(int) x]) continue;
            seen[(int) x] = true;
            firsts.add(x);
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
