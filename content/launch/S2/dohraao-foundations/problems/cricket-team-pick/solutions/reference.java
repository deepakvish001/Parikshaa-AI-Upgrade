import java.io.*;
import java.util.*;

public class Main {
    static class Player {
        String name;
        int runs, wickets;

        Player(String name, int runs, int wickets) {
            this.name = name;
            this.runs = runs;
            this.wickets = wickets;
        }

        int score() { return runs + 20 * wickets; }
    }

    // One pass, three bests. Strict > keeps the first player on every tie.
    static String pickTeam(Player[] players) {
        Player bat = null, bowl = null, allr = null;  // fresh for every test case
        for (Player p : players) {
            if (bat == null || p.runs > bat.runs) {
                bat = p;  // viz: bat
            }
            if (p.wickets > 0 && (bowl == null || p.wickets > bowl.wickets)) {
                bowl = p;  // viz: bowl
            }
            if (allr == null || p.score() > allr.score()) {
                allr = p;  // viz: all
            }
        }
        String bowler = bowl == null ? "NONE" : bowl.name;
        return bat.name + " " + bowler + " " + allr.name;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            Player[] players = new Player[n];
            for (int i = 0; i < n; i++) players[i] = new Player(in.next(), in.nextInt(), in.nextInt());
            String line = pickTeam(players);
            out.append(line).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
