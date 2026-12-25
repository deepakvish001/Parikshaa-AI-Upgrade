import java.io.*;
import java.util.*;

interface Watcher {
    void hear(Board board, int train);
}

class Board {
    private final LinkedHashSet<Watcher> watchers = new LinkedHashSet<>();

    boolean join(Watcher w) {
        boolean fresh = !watchers.remove(w);
        watchers.add(w);
        return fresh;
    }

    boolean leave(Watcher w) {
        return watchers.remove(w);
    }

    void announce(int train) {
        if (watchers.isEmpty()) return;
        for (Watcher w : new ArrayList<>(watchers)) {
            w.hear(this, train);
        }
    }

    int size() {
        return watchers.size();
    }
}

class Rider implements Watcher {
    private final int number;
    private final StringBuilder out;

    Rider(int number, StringBuilder out) {
        this.number = number;
        this.out = out;
    }

    public void hear(Board board, int train) {
        out.append(' ').append(number);
        if (number % 2 == 1) board.leave(this);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        Rider[] riders = new Rider[n + 1];
        for (int i = 1; i <= n; i++) riders[i] = new Rider(i, out);
        Board board = new Board();
        while (q-- > 0) {
            int op = in.nextInt();
            int x = in.nextInt();
            if (op == 3) {
                out.append(x);
                int before = out.length();
                board.announce(x);
                String told = out.substring(before);
                out.setLength(before);
                out.append(' ').append(board.size()).append(told.isEmpty() ? " none" : told).append('\n');
            } else {
                boolean ok = op == 1 ? board.join(riders[x]) : board.leave(riders[x]);
                if (!ok) out.append("no\n");
            }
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
