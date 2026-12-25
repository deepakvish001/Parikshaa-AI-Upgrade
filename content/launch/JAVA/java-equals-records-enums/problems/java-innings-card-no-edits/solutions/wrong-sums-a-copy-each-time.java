import java.io.*;
import java.util.*;

public class Main {
    static final class Innings {
        private final int[] runs;
        private final List<String> batters;
        private final int total;

        Innings(int[] runs, List<String> batters) {
            this.runs = runs.clone();
            this.batters = List.copyOf(batters);
            int sum = 0;
            for (int x : this.runs) sum += x;
            this.total = sum;
        }

        int at(int i) {
            return runs[i];
        }

        int total() {
            int sum = 0;
            for (int x : runs()) sum += x;
            return sum;
        }

        int[] runs() {
            return runs.clone();
        }

        List<String> batters() {
            return batters;
        }

        Innings with(int i, int r) {
            int[] next = runs.clone();
            next[i] = r;
            return new Innings(next, batters);
        }
    }

    static String summary(Innings v) {
        List<String> who = v.batters();
        return v.total() + " " + who.size() + " " + who.get(0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] mine = new int[n];
        for (int i = 0; i < n; i++) mine[i] = in.nextInt();
        List<String> names = new ArrayList<>();
        for (int i = 0; i < m; i++) names.add(in.next());
        List<Innings> saved = new ArrayList<>();
        saved.add(new Innings(mine, names));
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            if (type == 1) {
                Innings v = saved.get(in.nextInt() - 1);
                out.append(v.at(in.nextInt()));
            } else if (type == 2) {
                out.append(summary(saved.get(in.nextInt() - 1)));
            } else if (type == 3) {
                int i = in.nextInt();
                mine[i] = in.nextInt();
                out.append(summary(saved.get(0)));
            } else if (type == 4) {
                Innings v = saved.get(in.nextInt() - 1);
                int[] got = v.runs();
                int i = in.nextInt();
                got[i] = in.nextInt();
                out.append(v.at(i));
            } else if (type == 5) {
                Innings v = saved.get(in.nextInt() - 1);
                String name = in.next();
                names.add(name);
                try {
                    v.batters().add(name);
                } catch (UnsupportedOperationException e) {
                    // a refusal is fine
                }
                out.append(summary(v));
            } else if (type == 6) {
                saved.add(new Innings(mine, names));
                out.append(saved.size());
            } else {
                Innings v = saved.get(in.nextInt() - 1);
                Innings next = v.with(in.nextInt(), in.nextInt());
                saved.add(next);
                out.append(summary(v)).append(' ').append(next.total());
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
