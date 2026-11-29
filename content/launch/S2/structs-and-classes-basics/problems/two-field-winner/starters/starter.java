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

    // Return true when runner a is strictly better than runner b:
    // more points, or equal points and a smaller time.
    static boolean beats(Runner a, Runner b) {
        // TODO: your code here
        return false;
    }

    // Return the index of the winner. On a full tie, the first runner wins.
    static int winnerIndex(Runner[] runners) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Runner[] runners = new Runner[n];
        for (int i = 0; i < n; i++) runners[i] = new Runner(in.next(), in.nextInt(), in.nextInt());
        int w = winnerIndex(runners);
        StringBuilder out = new StringBuilder();
        out.append(runners[w].name).append('\n');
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
