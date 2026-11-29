import java.io.*;
import java.util.*;

public class Main {
    // Add each value of v to the end of pos (> 0) or neg (< 0). A 0 goes in neither.
    static void splitBySign(ArrayList<Long> v, ArrayList<Long> pos, ArrayList<Long> neg) {
        // TODO: your code here
    }

    // Return the text of one output line: the values with single spaces, or EMPTY.
    static String lineOf(ArrayList<Long> w) {
        // TODO: your code here
        return "";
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
