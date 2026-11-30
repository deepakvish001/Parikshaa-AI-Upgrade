import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), t = in.nextInt();
        for (int s = 0; s < k; s++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            // TODO: record this sheet
        }
        long exact = 0;     // TODO: cells under exactly t sheets
        long covered = 0;   // TODO: cells under at least 1 sheet
        System.out.println(exact + " " + covered);
    }
}

// Reads numbers fast. You only call in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
