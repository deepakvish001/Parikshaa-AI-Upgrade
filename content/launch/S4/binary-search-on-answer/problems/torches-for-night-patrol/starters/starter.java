import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        long[] c = new long[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long g = in.nextInt();
            // TODO: the largest whole number of hours T that g torches can burn together
            sb.append(0).append('\n');
        }
        System.out.print(sb);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
