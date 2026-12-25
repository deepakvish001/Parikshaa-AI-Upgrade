import java.io.*;
import java.util.*;

// Write the class Ward here.
class Ward {
    void arrive(int id, int score) {}
    void change(int id, int delta) {}
    void leave(int id) {}
    int call() { return -1; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Ward ward = new Ward();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String what = in.next();
            if (what.equals("call")) {
                out.append(ward.call()).append('\n');
                continue;
            }
            int id = in.nextInt();
            if (what.equals("leave")) ward.leave(id);
            else if (what.equals("arrive")) ward.arrive(id, in.nextInt());
            else ward.change(id, in.nextInt());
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
