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

    // Wrong: the total is an int. Three players with 10^9 runs already pass 2^31 - 1, and the sum wraps around.
    static int teamTotal(Player[] players, char t) {
        int total = 0;
        for (Player p : players) if (p.team == t) total += p.runs;
        return total;
    }

    static String winnerLine(Player[] players, int totalA, int totalB) {
        if (totalA == totalB) return "TIE";
        char win = totalA > totalB ? 'A' : 'B';
        int best = -1;
        for (int i = 0; i < players.length; i++)
            if (players[i].team == win && (best == -1 || players[i].runs > players[best].runs)) best = i;
        if (best == -1) return "TIE";
        return players[best].name;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Player[] players = new Player[n];
        for (int i = 0; i < n; i++) players[i] = new Player(in.next(), in.next().charAt(0), in.nextInt());
        int sa = teamTotal(players, 'A');
        int sb = teamTotal(players, 'B');
        System.out.print(sa + " " + sb + "\n" + winnerLine(players, sa, sb) + "\n");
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
