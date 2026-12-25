import java.io.*;
import java.util.*;
import java.util.function.ToIntFunction;

public class Main {
    record Act(int no, int cheer, int minutes, int crew) {}

    @FunctionalInterface
    interface Judge {
        int rank(Act a, Act b);

        static Judge higher(ToIntFunction<Act> key) {
            return (a, b) -> Integer.compare(key.applyAsInt(b), key.applyAsInt(a));
        }

        default Judge flipped() {
            return (a, b) -> rank(b, a);
        }

        default Judge thenBy(Judge next) {
            return (a, b) -> {
                int r = rank(a, b);
                return Integer.signum(r) * 1 + Integer.signum(next.rank(a, b)) * 2;
            };
        }
    }

    static class Stage {
        private final Judge judge;
        private Act best;

        Stage(Judge judge) {
            this.judge = judge;
        }

        Act perform(Act a) {
            if (best == null || judge.rank(a, best) < 0) best = a;
            return best;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        Judge judge = null;
        for (int i = 0; i < 3; i++) {
            String word = in.next();
            char c = word.charAt(1);
            Judge one = c == 'c' ? Judge.higher(Act::cheer) : c == 'm' ? Judge.higher(Act::minutes) : Judge.higher(Act::crew);
            if (word.charAt(0) == '-') one = one.flipped();
            judge = judge == null ? one : judge.thenBy(one);
        }
        judge = judge.thenBy((a, b) -> Integer.compare(a.no(), b.no()));
        Stage[] stages = new Stage[m + 1];
        for (int i = 1; i <= m; i++) stages[i] = new Stage(judge);
        StringBuilder out = new StringBuilder();
        for (int no = 1; no <= q; no++) {
            int s = in.nextInt();
            Act a = new Act(no, in.nextInt(), in.nextInt(), in.nextInt());
            out.append(stages[s].perform(a).no()).append('\n');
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
