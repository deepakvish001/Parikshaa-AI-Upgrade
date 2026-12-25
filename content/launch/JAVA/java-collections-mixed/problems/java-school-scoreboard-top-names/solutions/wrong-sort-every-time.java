import java.io.*;
import java.util.*;

public class Main {
    static class Board {
        private final Map<String, Integer> scores = new HashMap<>();
        private final TreeSet<String> rank = new TreeSet<>((a, b) -> {
            int c = Integer.compare(scores.get(b), scores.get(a));
            return c != 0 ? c : a.compareTo(b);
        });

        void add(String name, int points) {
            int old = 0;
            if (scores.containsKey(name)) {
                rank.remove(name);
                old = scores.get(name);
            }
            scores.put(name, old + points);
            rank.add(name);
        }

        void drop(String name) {
            if (scores.containsKey(name)) {
                rank.remove(name);
                scores.remove(name);
            }
        }

        Integer score(String name) {
            return scores.get(name);
        }

        List<String> top(int k) {
            List<String> best = new ArrayList<>();
            List<String> all = new ArrayList<>(scores.keySet());
            all.sort(rank.comparator());
            for (String name : all) {
                if (best.size() == k) break;
                best.add(name);
            }
            return Collections.unmodifiableList(best);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        List<String> last = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String name = in.next();
                board.add(name, in.nextInt());
            } else if (op.equals("drop")) board.drop(in.next());
            else if (op.equals("score")) {
                Integer s = board.score(in.next());
                out.append(s == null ? "-" : s.toString()).append('\n');
            } else {
                if (op.equals("top")) last = board.top(in.nextInt());
                out.append(last.isEmpty() ? "-" : String.join(" ", last)).append('\n');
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
