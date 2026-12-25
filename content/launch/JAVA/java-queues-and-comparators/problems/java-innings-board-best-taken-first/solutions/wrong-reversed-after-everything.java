import java.io.*;
import java.util.*;

class Innings {
    final String name;
    final int runs;
    final int balls;

    Innings(String name, int runs, int balls) {
        this.name = name;
        this.runs = runs;
        this.balls = balls;
    }
}

class Board {
    private final Comparator<Innings> order = Comparator.comparingInt((Innings x) -> x.runs)
            .thenComparingInt(x -> x.balls)
            .thenComparing(x -> x.name).reversed();
    private final PriorityQueue<Innings> heap = new PriorityQueue<>(order);

    void add(String name, int runs, int balls) {
        heap.offer(new Innings(name, runs, balls));
    }

    String take() {
        Innings best = heap.poll();
        return best == null ? null : best.name;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("add")) {
                String name = in.next();
                int runs = in.nextInt();
                board.add(name, runs, in.nextInt());
            } else {
                String got = board.take();
                out.append(got == null ? "none" : got).append('\n');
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
