import java.io.*;
import java.util.*;

public class Main {
    static class WorkoutCards {
        private final int n;
        private int left;
        private long state;
        private final HashMap<Integer, Integer> moved = new HashMap<>();

        WorkoutCards(int n, int seed) {
            this.n = n;
            this.left = n;
            this.state = seed;
        }

        int draw() {
            state = state * 48271 % 2147483647;
            int p = (int) (state % left);
            int card = moved.getOrDefault(p, p + 1);
            moved.put(p, moved.getOrDefault(left - 1, left));
            left--;
            if (left == 0) restart();
            return card;  // viz: draw
        }

        void restart() {
            left = n;
            moved.clear();  // viz: restart
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int seed = in.nextInt();
        int q = in.nextInt();
        WorkoutCards cards = new WorkoutCards(n, seed);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("D")) out.append(cards.draw()).append('\n');
            else cards.restart();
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
