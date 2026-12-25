import java.io.*;
import java.util.*;

public class Main {
    static String bestName;
    static long bestTotal;

    // name[i] is null for cross. Set bestName and bestTotal.
    static void bestScorer(int q, String[] name, int[] points) {
        ArrayDeque<Integer> lines = new ArrayDeque<>();
        for (int i = 0; i < q; i++) {
            if (name[i] != null) {
                lines.push(i);  // viz: add
            } else if (!lines.isEmpty()) {
                lines.pop();  // viz: cross
            }
        }
        TreeMap<String, Long> total = new TreeMap<>();
        for (int i : lines) total.merge(name[i], (long) points[i], Long::sum);
        bestName = "none";
        bestTotal = 0;
        for (Map.Entry<String, Long> entry : total.entrySet()) {
            if (entry.getValue() > bestTotal) {
                bestName = entry.getKey();
                bestTotal = entry.getValue();
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] name = new String[q];
        int[] points = new int[q];
        for (int i = 0; i < q; i++) {
            if (in.next().equals("add")) {
                name[i] = in.next();
                points[i] = in.nextInt();
            }
        }
        bestScorer(q, name, points);
        System.out.println(bestName + " " + bestTotal);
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
