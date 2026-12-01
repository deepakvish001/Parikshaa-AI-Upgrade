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
        ArrayList<Integer> line = new ArrayList<>();   // TODO: the ids (1-based), front to back
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < line.size(); j++) {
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
