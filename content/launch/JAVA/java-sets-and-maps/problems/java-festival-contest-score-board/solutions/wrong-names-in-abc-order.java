import java.io.*;
import java.util.*;

public class Main {
    static class Board {
        private final Map<String, Integer> total = new HashMap<>();
        private final TreeMap<Integer, LinkedHashSet<String>> byScore = new TreeMap<>();

        void add(String name, int points) {
            Integer old = total.get(name);
            if (old != null && points == 0) return;
            if (old != null) leaveScore(name, old);
            int now = (old == null ? 0 : old) + points;
            total.put(name, now);
            byScore.computeIfAbsent(now, k -> new LinkedHashSet<>()).add(name);
            List<String> sorted = new ArrayList<>(byScore.get(now));
            Collections.sort(sorted);
            byScore.put(now, new LinkedHashSet<>(sorted));
        }

        void remove(String name) {
            Integer old = total.remove(name);
            if (old != null) leaveScore(name, old);
        }

        private void leaveScore(String name, int score) {
            LinkedHashSet<String> group = byScore.get(score);
            group.remove(name);
            if (group.isEmpty()) byScore.remove(score);
        }

        String top() {
            if (byScore.isEmpty()) return "none";
            Map.Entry<Integer, LinkedHashSet<String>> best = byScore.lastEntry();
            return best.getKey() + " " + best.getValue().size() + " " + best.getValue().iterator().next();
        }

        String above(String name) {
            Integer score = total.get(name);
            if (score == null) return "none";
            Map.Entry<Integer, LinkedHashSet<String>> up = byScore.higherEntry(score);
            if (up == null) return "none";
            return up.getValue().iterator().next() + " " + up.getKey();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String name = in.next();
                board.add(name, in.nextInt());
            } else if (op.equals("remove")) {
                board.remove(in.next());
            } else if (op.equals("top")) {
                out.append(board.top()).append('\n');
            } else {
                out.append(board.above(in.next())).append('\n');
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
