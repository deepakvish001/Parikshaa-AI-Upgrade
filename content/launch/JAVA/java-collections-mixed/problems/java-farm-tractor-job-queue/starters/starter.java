import java.io.*;
import java.util.*;

public class Main {
// Write the class Dispatcher here.
static class Dispatcher {
    boolean add(String name, int priority) { return false; }
    boolean cancel(String name) { return false; }
    boolean change(String name, int priority) { return false; }
    String run() { return null; }
    List<String> done() { return new ArrayList<>(); }
}

    static String yes(boolean b) {
        return b ? "yes" : "no";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Dispatcher d = new Dispatcher();
        List<String> done = d.done();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String name = in.next();
                out.append(yes(d.add(name, in.nextInt())));
            } else if (op.equals("change")) {
                String name = in.next();
                out.append(yes(d.change(name, in.nextInt())));
            } else if (op.equals("cancel")) out.append(yes(d.cancel(in.next())));
            else if (op.equals("run")) {
                String name = d.run();
                out.append(name == null ? "idle" : name);
            } else if (op.equals("done")) {
                int i = in.nextInt();
                out.append(done.size()).append(' ').append(i <= done.size() ? done.get(i - 1) : "-");
            } else {
                try {
                    done.add("zzz");
                    out.append("changed");
                } catch (UnsupportedOperationException e) {
                    out.append("refused");
                }
            }
            out.append('\n');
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
