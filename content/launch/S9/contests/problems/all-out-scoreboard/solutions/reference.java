import java.io.*;
import java.util.*;

public class Main {
    static int[] finalScore(String events) {
        int home = 7, away = 7, ours = 0, theirs = 0;
        for (int i = 0; i < events.length(); i++) {
            if (events.charAt(i) == 'W') {
                away--;
                ours++;  // viz: win
                home = Math.min(7, home + 1);
                if (away == 0) {
                    ours += 2;
                    away = 7;
                }
            } else {
                home--;
                theirs++;  // viz: lose
                away = Math.min(7, away + 1);
                if (home == 0) {
                    theirs += 2;
                    home = 7;
                }
            }
        }
        return new int[] {ours, theirs};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] score = finalScore(in.next());
        System.out.println(score[0] + " " + score[1]);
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
