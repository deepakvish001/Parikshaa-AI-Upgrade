import java.io.*;
import java.util.*;

public class Main {
    // Rows start at 0, k, 2k, ...; the last row may have fewer than k students.
    static ArrayList<Integer> rowTallest(int[] heights, int k) {
        int n = heights.length;
        ArrayList<Integer> result = new ArrayList<>();
        for (int start = 0; start < n; start += k) {
            int best = heights[start];  // viz: start
            for (int j = start + 1; j < Math.min(start + k, n); j++) {
                if (heights[j] > best) {
                    best = heights[j];  // viz: taller
                }
            }
            result.add(best);  // viz: row
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] heights = new int[n];
        for (int i = 0; i < n; i++) heights[i] = in.nextInt();
        ArrayList<Integer> result = rowTallest(heights, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < result.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(result.get(i));
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
