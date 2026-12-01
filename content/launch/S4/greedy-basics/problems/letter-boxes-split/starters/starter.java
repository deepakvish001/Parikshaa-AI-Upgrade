import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        List<Integer> sizes = new ArrayList<>();
        // TODO: find the box sizes, from left to right
        StringBuilder out = new StringBuilder();
        out.append(sizes.size()).append('\n');
        for (int k = 0; k < sizes.size(); k++) {
            if (k > 0) out.append(' ');
            out.append(sizes.get(k));
        }
        System.out.println(out);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
