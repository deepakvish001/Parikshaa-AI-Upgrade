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

    // Return the total runs of all players of team t ('A' or 'B').
    static long teamTotal(Player[] players, char t) {
        // TODO: your code here
        return 0;
    }

    // Return "TIE" if the totals are equal. Otherwise return the name of the
    // top scorer of the winning team (the first one on a tie).
    static String winnerLine(Player[] players, long totalA, long totalB) {
        // TODO: your code here
        return "TIE";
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
        out.append(sa).append(' ').append(sb).append('\n').append(line).append('\n');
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
