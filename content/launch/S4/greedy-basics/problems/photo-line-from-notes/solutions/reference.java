import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n], k = new int[n];
        for (int p = 0; p < n; p++) {
            h[p] = in.nextInt();
            k[p] = in.nextInt();
        }
        // tallest first; among equal heights, the smaller count first
        Integer[] order = new Integer[n];
        for (int p = 0; p < n; p++) order[p] = p;
        Arrays.sort(order, (a, b) -> h[a] != h[b] ? Integer.compare(h[b], h[a]) : Integer.compare(k[a], k[b]));
        ArrayList<Integer> line = new ArrayList<>();   // ids (1-based), front to back
        for (int p : order) {
            // everyone already in the line is at least as tall as p, so p stands after exactly k[p] of them
            line.add(k[p], p + 1);   // viz: place
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            if (j > 0) out.append(' ');
            out.append(line.get(j));
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
