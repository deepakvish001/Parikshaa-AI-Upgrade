import java.io.*;
import java.util.*;

public class Main {
    static class LiveScores {
        private final int capacity, life;
        // used: match -> score, longest unused first. ends: match -> stale time, in order of saving.
        private final LinkedHashMap<Integer, Integer> used = new LinkedHashMap<>(16, 0.75f, true);
        private final LinkedHashMap<Integer, Integer> ends = new LinkedHashMap<>();

        LiveScores(int capacity, int life) {
            this.capacity = capacity;
            this.life = life;
        }

        private void dropStale(int t) {
            Iterator<Map.Entry<Integer, Integer>> it = ends.entrySet().iterator();
            while (it.hasNext()) {
                Map.Entry<Integer, Integer> first = it.next();
                if (first.getValue() > t) break;
                used.remove(first.getKey());
                it.remove();
            }
        }

        void save(int t, int match, int score) {
            dropStale(t);
            if (used.containsKey(match)) {
                used.remove(match);
                ends.remove(match);
            } else if (used.size() == capacity) {
                int old = used.keySet().iterator().next();
                used.remove(old);
                ends.remove(old);
            }
            used.put(match, score);
            ends.put(match, t + life);  // viz: save
        }

        int read(int t, int match) {
            dropStale(t);
            Integer score = used.get(match);  // viz: read
            return score == null ? -1 : score;
        }

        int alive(int t) {
            dropStale(t);
            return used.size();  // viz: alive
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int capacity = in.nextInt(), life = in.nextInt(), q = in.nextInt();
        LiveScores app = new LiveScores(capacity, life);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int t = in.nextInt();
            if (op.equals("C")) out.append(app.alive(t)).append('\n');
            else if (op.equals("R")) out.append(app.read(t, in.nextInt())).append('\n');
            else {
                int match = in.nextInt();
                app.save(t, match, in.nextInt());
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
