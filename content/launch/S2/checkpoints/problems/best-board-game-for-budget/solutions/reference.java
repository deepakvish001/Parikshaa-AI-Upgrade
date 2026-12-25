import java.io.*;
import java.util.*;

public class Main {
    static class Game {
        int price;
        int stars;
    }

    static int bestGame(int n, int budget, Game[] games) {
        int best = -1;
        for (int i = 0; i < n; i++) {
            Game g = games[i];
            if (g.price > budget) continue;  // viz: look
            if (best == -1 || g.stars > games[best - 1].stars
                    || (g.stars == games[best - 1].stars && g.price < games[best - 1].price)) {
                best = i + 1;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int budget = in.nextInt();
        Game[] games = new Game[n];
        for (int i = 0; i < n; i++) {
            games[i] = new Game();
            games[i].price = in.nextInt();
            games[i].stars = in.nextInt();
        }
        System.out.println(bestGame(n, budget, games));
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
