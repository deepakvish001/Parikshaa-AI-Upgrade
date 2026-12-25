import java.io.*;
import java.util.*;

class Cow implements Comparable<Cow> {
    int shed, tag, litres;

    Cow(int shed, int tag, int litres) {
        this.shed = shed;
        this.tag = tag;
        this.litres = litres;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Cow)) return false;
        Cow c = (Cow) o;
        return shed == c.shed && tag == c.tag && litres == c.litres;
    }

    @Override
    public int hashCode() {
        return Objects.hash(shed, tag, litres);
    }

    @Override
    public int compareTo(Cow o) {
        if (litres != o.litres) return Integer.compare(o.litres, litres);
        if (shed != o.shed) return Integer.compare(shed, o.shed);
        return Integer.compare(tag, o.tag);
    }
}

class Herd {
    private final HashMap<Long, Cow> byName = new HashMap<>();
    private final TreeSet<Cow> ranking = new TreeSet<>();

    private static long name(int shed, int tag) {
        return shed * 1000003L + tag;
    }

    boolean add(int shed, int tag, int litres) {
        if (byName.containsKey(name(shed, tag))) return false;
        Cow c = new Cow(shed, tag, litres);
        byName.put(name(shed, tag), c);
        ranking.add(c);
        return true;
    }

    boolean milk(int shed, int tag, int litres) {
        Cow c = byName.get(name(shed, tag));
        if (c == null) return false;
        ranking.remove(c);
        c.litres = litres;
        ranking.add(c);
        return true;
    }

    boolean move(int shed, int tag, int newShed) {
        Cow c = byName.get(name(shed, tag));
        if (c == null || byName.containsKey(name(newShed, tag))) return false;
        byName.remove(name(shed, tag));
        ranking.remove(c);
        c.shed = newShed;
        byName.put(name(newShed, tag), c);
        ranking.add(c);
        return true;
    }

    boolean gone(int shed, int tag) {
        Cow c = byName.remove(name(shed, tag));
        if (c == null) return false;
        ranking.remove(c);
        return true;
    }

    Cow best() {
        Cow top = null;
        for (Cow c : byName.values()) if (top == null || c.compareTo(top) < 0) top = c;
        return top;
    }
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
