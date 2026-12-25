import java.io.*;
import java.util.*;

public class Main {
    static int[] champion(int n, String[] grid) {
        int bestPoints = -1, bestWins = -1, team = 0;
        for (int i = 0; i < n; i++) {
            int wins = 0, draws = 0;
            for (int j = 0; j < n; j++) {
                char ch = grid[i].charAt(j);
                if (ch == 'W') wins++;
                if (ch == 'D') draws++;
            }
            int points = 3 * wins + draws;  // viz: row
            if (points > bestPoints || (points == bestPoints && wins > bestWins)) {
                bestPoints = points;
                bestWins = wins;
                team = i + 1;
            }
        }
        return new int[] {team, bestPoints};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] grid = new String[n];
        for (int i = 0; i < n; i++) grid[i] = in.next();
        int[] answer = champion(n, grid);
        System.out.println(answer[0] + " " + answer[1]);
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
