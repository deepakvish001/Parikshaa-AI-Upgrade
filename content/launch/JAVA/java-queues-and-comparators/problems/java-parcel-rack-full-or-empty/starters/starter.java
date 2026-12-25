import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int c1 = in.nextInt(), c2 = in.nextInt(), q = in.nextInt();
        Rack[] racks = { new Rack(c1), new Rack(c2) };
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            Rack r = racks[in.nextInt() - 1];
            String name = op.equals("add") || op.equals("offer") ? in.next() : null;
            try {
                if (op.equals("add")) out.append(r.add(name));
                else if (op.equals("offer")) out.append(r.offer(name));
                else if (op.equals("remove")) out.append(r.remove());
                else if (op.equals("poll")) out.append(r.poll());
                else if (op.equals("element")) out.append(r.element());
                else out.append(r.peek());
            } catch (RuntimeException e) {
                out.append(e.getClass().getSimpleName());
            }
            out.append('\n');
        }
        out.append(racks[0].size()).append(' ').append(racks[1].size());
        System.out.println(out);
    }
}

// Write the class Rack here.
class Rack {
    Rack(int cap) {}
    boolean add(String p) { return false; }
    boolean offer(String p) { return false; }
    String remove() { return ""; }
    String poll() { return ""; }
    String element() { return ""; }
    String peek() { return ""; }
    int size() { return 0; }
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
