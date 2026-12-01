import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    static HashMap<String, Node> var = new HashMap<>();

    static Node ref(String w) { return w.equals("null") ? null : var.get(w); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < m; i++) {
            String w0 = in.next();
            if (w0.equals("print")) {
                Node cur = ref(in.next());
                // BUG: a do-while reads cur.val before checking cur, so "print X" with X = null throws.
                StringBuilder line = new StringBuilder();
                do {
                    if (line.length() > 0) line.append(' ');
                    line.append(cur.val);
                    cur = cur.next;
                } while (cur != null);
                out.append(line).append('\n');
                continue;
            }
            in.next();
            String w2 = in.next();
            if (w0.endsWith(".next")) {
                var.get(w0.substring(0, w0.length() - 5)).next = ref(w2);
            } else if (w0.endsWith(".val")) {
                var.get(w0.substring(0, w0.length() - 4)).val = Integer.parseInt(w2);
            } else if (w2.equals("new")) {
                var.put(w0, new Node(in.nextInt()));
            } else if (w2.endsWith(".next")) {
                var.put(w0, var.get(w2.substring(0, w2.length() - 5)).next);
            } else {
                var.put(w0, ref(w2));
            }
        }
        System.out.print(out);
    }
}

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
