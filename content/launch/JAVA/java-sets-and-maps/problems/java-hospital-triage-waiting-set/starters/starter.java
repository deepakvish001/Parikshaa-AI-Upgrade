import java.io.*;
import java.util.*;

public class Main {
    // Write the class Triage here (and any helper class it needs).
    static class Triage {
        void add(String id, int severity) {}
        void change(String id, int severity) {}
        void leave(String id) {}
        String next() { return "none"; }
        String gentle(int s) { return "none"; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Triage room = new Triage();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String id = in.next();
                room.add(id, in.nextInt());
            } else if (op.equals("change")) {
                String id = in.next();
                room.change(id, in.nextInt());
            } else if (op.equals("leave")) {
                room.leave(in.next());
            } else if (op.equals("next")) {
                out.append(room.next()).append('\n');
            } else {
                out.append(room.gentle(in.nextInt())).append('\n');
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
