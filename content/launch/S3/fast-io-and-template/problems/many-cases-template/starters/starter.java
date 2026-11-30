import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a FastReader, a loop over the t garlands, 1 solve() per garland, and a
    // PrintWriter flushed once. Whatever you keep between garlands must be reset after each one.
    static class FastReader {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st;

        String next() throws IOException {
            while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            return st.nextToken();
        }

        int nextInt() throws IOException {
            return Integer.parseInt(next());
        }
    }

    static void solve(FastReader in, PrintWriter out) throws IOException {
        // TODO: read n and the n kinds; print the total thread length of this garland
    }

    public static void main(String[] args) throws IOException {
        FastReader in = new FastReader();
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        int t = in.nextInt();
        while (t-- > 0) solve(in, out);
        out.flush();
    }
}
