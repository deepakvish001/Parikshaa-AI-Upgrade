import java.io.*;
import java.util.*;

public class Main {
    // Write the class StallLane here.
    static class StallLane {
        void open(int pos, String name) {}
        void close(int pos) {}
        String find(int x, int r) { return "none"; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StallLane lane = new StallLane();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("open")) {
                int pos = in.nextInt();
                lane.open(pos, in.next());
            } else if (op.equals("close")) {
                lane.close(in.nextInt());
            } else {
                int x = in.nextInt();
                int r = in.nextInt();
                out.append(lane.find(x, r)).append('\n');
            }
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
