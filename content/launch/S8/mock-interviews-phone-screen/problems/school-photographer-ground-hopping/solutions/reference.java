import java.io.*;
import java.util.*;

public class Main {
    // Match i runs from start[i] to end[i]; g minutes are needed between two matches.
    static int mostMatches(int n, int g, int[] start, int[] end) {
        int[][] games = new int[n][];
        for (int i = 0; i < n; i++) games[i] = new int[] {end[i], start[i]};
        Arrays.sort(games, (a, b) -> Integer.compare(a[0], b[0]));
        int taken = 0;
        long freeAt = 0;
        for (int[] game : games) {
            if (game[1] >= freeAt) {  // viz: look
                taken++;
                freeAt = (long) game[0] + g;  // viz: take
            }
        }
        return taken;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), g = in.nextInt();
        int[] start = new int[n];
        int[] end = new int[n];
        for (int i = 0; i < n; i++) {
            start[i] = in.nextInt();
            end[i] = in.nextInt();
        }
        System.out.println(mostMatches(n, g, start, end));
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
