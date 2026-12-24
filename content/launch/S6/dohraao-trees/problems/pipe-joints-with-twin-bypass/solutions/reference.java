import java.io.*;
import java.util.*;

public class Main {
    static int fewestPipes(long a, long b) {
        int pipes = 0;
        while (a != b) {
            if (a / 2 == b / 2) return pipes + 1;
            if (a > b) a /= 2;
            else b /= 2;
            pipes++;
        }
        return pipes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            out.append(fewestPipes(a, b)).append('\n');  // viz: ask
        }
        System.out.print(out);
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
