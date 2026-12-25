import java.io.*;
import java.util.*;

public class Main {
    static class TuckLine {
        void join(int s, int c) {}
        int serve() { return -1; }
        void leave(int s) {}
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, run the operations on a TuckLine, print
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
