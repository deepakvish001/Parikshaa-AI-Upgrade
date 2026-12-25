import java.io.*;
import java.util.*;

// Write the classes Cow and Herd here.
class Cow implements Comparable<Cow> {
    int shed, tag, litres;
    Cow(int shed, int tag, int litres) {}
    public int compareTo(Cow o) { return 0; }
}
class Herd {
    boolean add(int shed, int tag, int litres) { return false; }
    boolean milk(int shed, int tag, int litres) { return false; }
    boolean move(int shed, int tag, int newShed) { return false; }
    boolean gone(int shed, int tag) { return false; }
    Cow best() { return null; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Herd herd = new Herd();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("best")) {
                Cow c = herd.best();
                out.append(c == null ? "NONE" : c.shed + " " + c.tag + " " + c.litres).append('\n');
                continue;
            }
            int s = in.nextInt();
            int t = in.nextInt();
            if (op.equals("twin")) {
                Cow a = new Cow(s, t, in.nextInt());
                int s2 = in.nextInt();
                int t2 = in.nextInt();
                Cow b = new Cow(s2, t2, in.nextInt());
                HashSet<Cow> hashed = new HashSet<>();
                TreeSet<Cow> sorted = new TreeSet<>();
                hashed.add(a);
                hashed.add(b);
                sorted.add(a);
                sorted.add(b);
                out.append(hashed.size()).append(' ').append(sorted.size()).append('\n');
                continue;
            }
            boolean ok;
            if (op.equals("add")) ok = herd.add(s, t, in.nextInt());
            else if (op.equals("milk")) ok = herd.milk(s, t, in.nextInt());
            else if (op.equals("move")) ok = herd.move(s, t, in.nextInt());
            else ok = herd.gone(s, t);
            out.append(ok ? "YES" : "NO").append('\n');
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
