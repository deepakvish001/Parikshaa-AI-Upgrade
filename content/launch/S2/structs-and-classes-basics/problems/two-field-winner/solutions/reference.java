import java.io.*;
import java.util.*;

public class Main {
    static class Runner {
        String name;
        int points;
        int time;

        Runner(String name, int points, int time) {
            this.name = name;
            this.points = points;
            this.time = time;
        }
    }

    // True when runner a is strictly better than runner b.
    static boolean beats(Runner a, Runner b) {
        if (a.points != b.points) return a.points > b.points;
        return a.time < b.time;
    }

    // Keep the index of the best runner. A full tie never moves best, so the first one stays.
    static int winnerIndex(Runner[] runners) {
        int best = 0;
        for (int i = 1; i < runners.length; i++) {
            int pts = runners[i].points;
            int sec = runners[i].time;
            if (beats(runners[i], runners[best])) {  // viz: check
                best = i;  // viz: move
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Runner[] runners = new Runner[n];
        for (int i = 0; i < n; i++) runners[i] = new Runner(in.next(), in.nextInt(), in.nextInt());
        int w = winnerIndex(runners);
        StringBuilder out = new StringBuilder();
        out.append(runners[w].name).append('\n');  // viz: print
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
