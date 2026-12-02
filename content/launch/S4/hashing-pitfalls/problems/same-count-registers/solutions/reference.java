import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int m = in.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        // 1 map of differences: +1 for every token entry, -1 for every plate entry.
        HashMap<Integer, Integer> diff = new HashMap<>();
        for (int x : a) {
            diff.merge(x, 1, Integer::sum);  // viz: add
        }
        for (int x : b) {
            diff.merge(x, -1, Integer::sum);  // viz: sub
        }
        int smallest = -1;
        for (Map.Entry<Integer, Integer> e : diff.entrySet()) {
            int x = e.getKey();
            int d = e.getValue();  // unboxed to int: d != 0 compares numbers, not objects
            if (d != 0 && (smallest == -1 || x < smallest)) {
                smallest = x;  // viz: differ
            }
        }
        System.out.println(smallest == -1 ? "YES" : "NO " + smallest);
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
