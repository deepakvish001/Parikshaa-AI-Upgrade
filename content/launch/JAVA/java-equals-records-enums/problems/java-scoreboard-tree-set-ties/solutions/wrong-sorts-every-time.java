import java.io.*;
import java.util.*;

public class Main {
    record Score(String name, int runs, int balls) implements Comparable<Score> {
        @Override
        public int compareTo(Score o) {
            if (runs != o.runs) return Integer.compare(o.runs, runs);
            if (balls != o.balls) return Integer.compare(balls, o.balls);
            return name.compareTo(o.name);
        }
    }

    static class Board {
        private final TreeSet<Score> order = new TreeSet<>();
        private final Map<String, Score> current = new HashMap<>();

        void put(Score s) {
            Score old = current.put(s.name(), s);
            if (old != null) order.remove(old);
            order.add(s);
        }

        boolean remove(String name) {
            Score old = current.remove(name);
            if (old == null) return false;
            order.remove(old);
            return true;
        }

        int size() {
            return current.size();
        }

        String leader() {
            List<Score> all = new ArrayList<>(current.values());
            Collections.sort(all);
            return all.isEmpty() ? "-" : all.get(0).name();
        }

        String below(String name) {
            Score mine = current.get(name);
            if (mine == null) return "-";
            Score next = order.higher(mine);
            return next == null ? "-" : next.name();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            if (type == 1) {
                board.put(new Score(in.next(), in.nextInt(), in.nextInt()));
                out.append(board.size()).append(' ').append(board.leader());
            } else if (type == 2) {
                out.append(board.remove(in.next())).append(' ');
                out.append(board.size()).append(' ').append(board.leader());
            } else if (type == 3) {
                out.append(board.below(in.next()));
            } else {
                Score a = new Score(in.next(), in.nextInt(), in.nextInt());
                Score b = new Score(in.next(), in.nextInt(), in.nextInt());
                out.append(a.equals(b)).append(' ').append(Integer.signum(a.compareTo(b)));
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
