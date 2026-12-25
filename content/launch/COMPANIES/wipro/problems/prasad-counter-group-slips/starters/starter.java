import java.io.*;
import java.util.*;

public class Main {
    // join(g): the next person, of group g, arrives. serve(): the person served, or -1.
    static class SlipLine {

        SlipLine(int limit) {
            // TODO: your code here
        }

        void join(int g) {
            // TODO: your code here
        }

        int serve() {
            // TODO: your code here
            return -1;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        SlipLine counter = new SlipLine(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("J")) counter.join(in.nextInt());
            else out.append(counter.serve()).append('\n');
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
