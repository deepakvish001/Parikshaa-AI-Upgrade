import java.io.*;
import java.util.*;

public class Main {
    static class Player {
        String name;
        char team;
        int runs;

        Player(String name, char team, int runs) {
            this.name = name;
            this.team = team;
            this.runs = runs;
        }
    }

    // Add the runs of every player of team t. The total can pass 2^31 - 1, so it is long.
    static long teamTotal(Player[] players, char t) {
        long total = 0;
        for (Player p : players) {
            if (p.team == t) {
                int r = p.runs;
                total += r;  // viz: add
            }
        }
        return total;
    }

    // Equal totals: no winner. Else the top scorer of the winning team, first one on a tie.
    static String winnerLine(Player[] players, long totalA, long totalB) {
        if (totalA == totalB) return "TIE";
        char win = totalA > totalB ? 'A' : 'B';
        int best = -1;
        for (int i = 0; i < players.length; i++) {
            if (players[i].team == win) {
                int r = players[i].runs;
                if (best == -1 || r > players[best].runs) {
                    best = i;  // viz: move
                }
            }
        }
        return players[best].name;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Player[] players = new Player[n];
        for (int i = 0; i < n; i++) players[i] = new Player(in.next(), in.next().charAt(0), in.nextInt());
        long sa = teamTotal(players, 'A');
        long sb = teamTotal(players, 'B');
        String line = winnerLine(players, sa, sb);
        StringBuilder out = new StringBuilder();
        out.append(sa).append(' ').append(sb).append('\n').append(line).append('\n');  // viz: print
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
