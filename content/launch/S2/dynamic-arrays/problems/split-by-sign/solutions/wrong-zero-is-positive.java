import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses x >= 0 for the first list, so every draw (0) is added to the wins.
    static void splitBySign(ArrayList<Long> v, ArrayList<Long> pos, ArrayList<Long> neg) {
        for (long x : v) {
            if (x >= 0) pos.add(x);
            else neg.add(x);
        }
    }

    static String lineOf(ArrayList<Long> w) {
        if (w.isEmpty()) return "EMPTY";
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < w.size(); i++) {
            if (i > 0) s.append(' ');
            s.append(w.get(i));
        }
        return s.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<Long> v = new ArrayList<>();
        for (int i = 0; i < n; i++) v.add(in.nextLong());
        ArrayList<Long> pos = new ArrayList<>();
        ArrayList<Long> neg = new ArrayList<>();
        splitBySign(v, pos, neg);
        System.out.println(lineOf(pos) + "\n" + lineOf(neg));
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
