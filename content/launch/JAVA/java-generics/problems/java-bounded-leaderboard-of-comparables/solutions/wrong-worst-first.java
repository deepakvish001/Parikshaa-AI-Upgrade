import java.io.*;
import java.util.*;

abstract class Produce implements Comparable<Produce> {
    final String name;
    final int weight;

    Produce(String name, int weight) {
        this.name = name;
        this.weight = weight;
    }

    public int compareTo(Produce other) {
        return Integer.compare(weight, other.weight);
    }

    public String toString() {
        return name + ":" + weight;
    }
}

class Pumpkin extends Produce {
    Pumpkin(String name, int weight) {
        super(name, weight);
    }
}

class Melon extends Produce {
    Melon(String name, int weight) {
        super(name, weight);
    }
}

class Board<T extends Comparable<? super T>> {
    private final int places;
    private final List<T> rows = new ArrayList<>();

    Board(int places) {
        this.places = places;
    }

    boolean add(T x) {
        int at = 0;
        while (at < rows.size() && rows.get(at).compareTo(x) >= 0) at++;
        rows.add(at, x);
        if (rows.size() > places) rows.remove(rows.size() - 1);
        return at < places;
    }

    void addAll(Collection<? extends T> more) {
        for (T x : more) add(x);
    }

    void copyTo(Collection<? super T> out) {
        for (int i = rows.size() - 1; i >= 0; i--) out.add(rows.get(i));
    }

    T takeBest() {
        return rows.isEmpty() ? null : rows.remove(0);
    }

    int size() {
        return rows.size();
    }
}

public class Main {
    static <T extends Comparable<? super T>> String show(Board<T> board) {
        List<Object> seen = new ArrayList<>();
        board.copyTo(seen);
        if (seen.isEmpty()) return "-";
        StringJoiner row = new StringJoiner(" ");
        for (Object o : seen) row.add(o.toString());
        seen.clear();
        return row.toString();
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        Board<Pumpkin> pumpkins = new Board<>(k);
        Board<Produce> open = new Board<>(k);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("pumpkin")) out.append(pumpkins.add(new Pumpkin(in.next(), in.nextInt())) ? "yes" : "no");
            else if (op.equals("melon")) out.append(open.add(new Melon(in.next(), in.nextInt())) ? "yes" : "no");
            else if (op.equals("merge")) {
                List<Pumpkin> copy = new ArrayList<>();
                pumpkins.copyTo(copy);
                open.addAll(copy);
                out.append(open.size());
            } else if (op.equals("show")) {
                out.append(in.next().equals("p") ? show(pumpkins) : show(open));
            } else {
                Produce best = in.next().equals("p") ? pumpkins.takeBest() : open.takeBest();
                out.append(best == null ? "-" : best.toString());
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
