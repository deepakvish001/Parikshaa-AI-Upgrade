import java.io.*;
import java.util.*;

public class Main {
    // Bug: tallest first is right, but among equal heights it places the LARGER count first.
    // That person's count includes an equal-height person who is not in the line yet, so the
    // insert index lands 1 place too far back once enough taller people are there.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n], k = new int[n];
        for (int p = 0; p < n; p++) {
            h[p] = in.nextInt();
            k[p] = in.nextInt();
        }
        Integer[] order = new Integer[n];
        for (int p = 0; p < n; p++) order[p] = p;
        Arrays.sort(order, (a, b) -> h[a] != h[b] ? Integer.compare(h[b], h[a]) : Integer.compare(k[b], k[a]));
        ArrayList<Integer> line = new ArrayList<>();
        for (int p : order) line.add(Math.min(k[p], line.size()), p + 1);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            if (j > 0) out.append(' ');
            out.append(line.get(j));
        }
        System.out.println(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
