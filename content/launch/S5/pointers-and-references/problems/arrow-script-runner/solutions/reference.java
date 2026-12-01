import java.io.*;
import java.util.*;

public class Main {
    // Runs the commands (each given as its words) and returns the printed lines.
    static List<String> runScript(List<String[]> cmds) {
        // Array pool: box i has val[i] and nxt[i]. Box 0 is never used, so 0 plays the role of null.
        int[] val = new int[cmds.size() + 1], nxt = new int[cmds.size() + 1];
        int boxes = 0;
        HashMap<String, Integer> var = new HashMap<>();  // variable name -> its box (0 = null)
        List<String> out = new ArrayList<>();
        for (String[] p : cmds) {
            if (p[0].equals("print")) {
                String name = p[1];
                int box = var.get(name);
                StringBuilder line = new StringBuilder();
                while (box != 0) {
                    if (line.length() > 0) line.append(' ');
                    line.append(val[box]);
                    box = nxt[box];
                }
                out.add(line.length() == 0 ? "null" : line.toString());  // viz: print
            } else if (p[0].endsWith(".next")) {
                // X.next = Y: change the box X points to. Every name that points to it sees this.
                String name = p[0].substring(0, p[0].length() - 5);
                int box = var.get(name);
                int target = p[2].equals("null") ? 0 : var.get(p[2]);
                nxt[box] = target;  // viz: link
            } else if (p[0].endsWith(".val")) {
                String name = p[0].substring(0, p[0].length() - 4);
                int box = var.get(name);
                val[box] = Integer.parseInt(p[2]);  // viz: setval
            } else if (p[2].equals("new")) {
                // X = new V: a brand-new box; only X moves.
                String name = p[0];
                boxes++;
                val[boxes] = Integer.parseInt(p[3]);
                nxt[boxes] = 0;
                int box = boxes;
                var.put(name, box);  // viz: new
            } else if (p[2].endsWith(".next")) {
                // X = Y.next: X moves to the box after Y's box. No box changes.
                String name = p[0];
                int box = nxt[var.get(p[2].substring(0, p[2].length() - 5))];
                var.put(name, box);  // viz: follow
            } else {
                // X = Y (or X = null): X moves to the same box as Y. No box is copied.
                String name = p[0];
                int box = p[2].equals("null") ? 0 : var.get(p[2]);
                var.put(name, box);  // viz: alias
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        List<String[]> cmds = new ArrayList<>();
        for (int i = 0; i < m; i++) cmds.add(in.command());
        StringBuilder out = new StringBuilder();
        for (String line : runScript(cmds)) out.append(line).append('\n');
        System.out.print(out);
    }
}

// Reads words fast. in.command() returns the words of one command: 2 for print, 4 for new, else 3.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    String[] command() throws IOException {
        String w0 = next();
        if (w0.equals("print")) return new String[] {w0, next()};
        String eq = next(), w2 = next();
        if (!w0.contains(".") && w2.equals("new")) return new String[] {w0, eq, w2, next()};
        return new String[] {w0, eq, w2};
    }
}
