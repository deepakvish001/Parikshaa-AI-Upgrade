import java.io.*;
import java.util.*;

public class Main {
    static class MessQueue {
        final ArrayList<String> line = new ArrayList<>();

        void join(String name) {
            line.add(name);
        }

        void cutIn(int place, String name) {
            int index = place >= line.size() ? line.size() : place - 1;
            line.add(index, name);
        }

        String serve() {
            if (line.isEmpty()) return "-";
            return line.remove(0);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        MessQueue queue = new MessQueue();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("J")) queue.join(in.next());
            else if (op.equals("C")) {
                int place = in.nextInt();
                queue.cutIn(place, in.next());
            } else out.append(queue.serve()).append('\n');
        }
        out.append(queue.line.isEmpty() ? "empty" : String.join(" ", queue.line));
        System.out.println(out);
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
