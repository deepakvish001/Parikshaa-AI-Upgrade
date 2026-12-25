import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TicketLine[] lines = { new TicketLine(), new TicketLine() };
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int w = in.nextInt() - 1;
            if (op.equals("join")) lines[w].join(in.next());
            else if (op.equals("serve")) out.append(lines[w].serve()).append('\n');
            else if (op.equals("front")) out.append(lines[w].front()).append('\n');
            else if (op.equals("skip")) out.append(lines[w].skip()).append('\n');
            else if (op.equals("close")) out.append(lines[w].closeInto(lines[1 - w])).append('\n');
            else out.append(lines[w].listing()).append('\n');
        }
        System.out.print(out);
    }
}

// Write the class TicketLine here.
class TicketLine {
    void join(String name) {}
    String serve() { return ""; }
    String front() { return ""; }
    String skip() { return ""; }
    int closeInto(TicketLine other) { return 0; }
    String listing() { return ""; }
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
