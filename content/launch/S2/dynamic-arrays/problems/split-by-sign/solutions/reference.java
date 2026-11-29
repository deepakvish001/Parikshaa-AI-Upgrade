import java.io.*;
import java.util.*;

public class Main {
    // Add each value of v to the end of pos (> 0) or neg (< 0). A 0 is a draw: it goes in neither.
    // Java passes the references, so pos.add changes the caller's lists.
    static void splitBySign(ArrayList<Long> v, ArrayList<Long> pos, ArrayList<Long> neg) {
        for (int i = 0; i < v.size(); i++) {
            long x = v.get(i);
            if (x > 0) pos.add(x);  // viz: win
            else if (x < 0) neg.add(x);  // viz: loss
            else continue;  // viz: draw
        }
    }

    // The text of one output line: the values with single spaces, or EMPTY.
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
