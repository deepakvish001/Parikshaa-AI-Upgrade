import java.io.*;
import java.util.*;
import java.util.function.IntUnaryOperator;

interface Edition {
    int number();
    int shelves();
    int copies(int shelf);
    long total();
}

final class Printed implements Edition {
    private final int number;
    private final int[] copies;
    private volatile long total;

    Printed(int number, int[] copies) {
        this.number = number;
        this.copies = copies.clone();
        long s = 0;
        for (int c : copies) s += c;
        this.total = s;
    }

    void fill(int shelf, int value) {
        copies[shelf] = value;
        total += value;
    }
    public int number() { return number; }
    public int shelves() { return copies.length; }
    public int copies(int shelf) { return copies[shelf]; }
    public long total() { return total; }
}

class Board {
    private volatile Printed latest;

    boolean publish(int number, int shelves, IntUnaryOperator copiesOf) {
        int[] built = new int[shelves];
        Printed ready = new Printed(number, built);
        synchronized (this) {
            if (latest != null && number <= latest.number()) {
                for (int i = 0; i < shelves; i++) copiesOf.applyAsInt(i);
                return false;
            }
            latest = ready;
        }
        for (int i = 0; i < shelves; i++) ready.fill(i, copiesOf.applyAsInt(i));
        return true;
    }

    Edition current() {
        return latest;
    }
}

public class Main {
    static void stuck() {
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void aside(Runnable r) {
        Thread t = new Thread(r);
        t.setDaemon(true);
        t.start();
        try {
            t.join(1200);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }
        if (t.isAlive()) stuck();
    }

    static String show(Edition e) {
        if (e == null) return "none";
        try {
            long sum = 0;
            for (int i = 0; i < e.shelves(); i++) sum += e.copies(i);
            return e.number() + " " + e.shelves() + " " + e.total() + " " + sum;
        } catch (RuntimeException x) {
            return "broken";
        }
    }

    static int[] readArray(In in) throws IOException {
        int[] a = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        List<Edition> kept = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        Thread driver = new Thread(() -> {
            try {
                for (int step = 0; step < q; step++) {
                    int number = in.nextInt();
                    int[] mine = readArray(in);
                    int k = in.nextInt(), act = in.nextInt();
                    int rivalNumber = act == 2 ? in.nextInt() : 0;
                    int[] rival = act == 2 ? readArray(in) : null;
                    int[] calls = new int[1];
                    IntUnaryOperator source = i -> {
                        if (i != calls[0]++) out.append("wrong order of shelves\n");
                        if (act != 0 && i == k - 1) {
                            if (act == 2) aside(() -> out.append("rival ").append(board.publish(rivalNumber, rival.length, j -> rival[j])).append('\n'));
                            aside(() -> {
                                Edition seen = board.current();
                                out.append("peek ").append(show(seen)).append('\n');
                                kept.add(seen);
                            });
                        }
                        return mine[i];
                    };
                    boolean won = board.publish(number, mine.length, source);
                    if (calls[0] != mine.length) out.append("shelves not read\n");
                    Edition after = board.current();
                    out.append(won).append(' ').append(show(after)).append('\n');
                    kept.add(after);
                }
                out.append("kept\n");
                for (Edition e : kept) out.append(show(e)).append('\n');
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        });
        driver.setDaemon(true);
        driver.start();
        try {
            driver.join(2500);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }
        if (driver.isAlive()) stuck();
        System.out.print(out);
        System.out.flush();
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
