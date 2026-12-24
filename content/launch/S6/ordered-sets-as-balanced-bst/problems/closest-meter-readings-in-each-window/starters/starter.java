import java.io.*;
import java.util.*;

public class Main {
    static TreeMap<Integer, Integer> vals = new TreeMap<>();
    static TreeMap<Integer, Integer> gaps = new TreeMap<>();

    static void change(TreeMap<Integer, Integer> map, int key, int step) {
        if (map.merge(key, step, Integer::sum) == 0) map.remove(key);
    }

    // Return {smallest difference, how many} for every group of k readings.
    static int[][] closestReadings(int[] a, int k) {
        // TODO: your code here
        return new int[a.length - k + 1][2];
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
