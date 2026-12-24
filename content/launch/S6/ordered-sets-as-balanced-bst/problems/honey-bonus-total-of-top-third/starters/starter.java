import java.io.*;
import java.util.*;

public class Main {
    static TreeMap<Integer, Integer> top = new TreeMap<>(), rest = new TreeMap<>();
    static int inTop = 0, inRest = 0;
    static long total = 0;

    static void change(TreeMap<Integer, Integer> map, int key, int step) {
        if (map.merge(key, step, Integer::sum) == 0) map.remove(key);
    }

    // word[i], v[i] are one change. Return the bonus total after each change.
    static long[] topThird(String[] word, int[] v) {
        // TODO: your code here
        return new long[word.length];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
