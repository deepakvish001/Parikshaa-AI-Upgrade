import java.io.*;
import java.util.*;

public class Main {
    static class Desk {
        String run(String kind, long a, long b, long c, int stamp) {
            // TODO: your code here
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Desk desk = new Desk();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= q; i++) {
            String kind = in.next();
            long a = 0, b = 0, c = 0;
            if (kind.equals("ADD")) {
                a = in.nextLong();
                b = in.nextLong();
                c = in.nextLong();
            } else if (kind.equals("BOOST")) {
                a = in.nextLong();
                b = in.nextLong();
            } else if (!kind.equals("SERVE")) {
                a = in.nextLong();
            }
            out.append(desk.run(kind, a, b, c, i)).append('\n');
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
