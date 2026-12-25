import java.io.*;
import java.util.*;

public class Main {
    // events[i] = {type, p, x}. Return the answers of type 2.
    static List<Integer> roundsWon(int[] score, int[][] events) {
        int n = score.length;
        int[] top = new int[2 * n];
        for (int i = 0; i < n; i++) top[n + i] = score[i];
        for (int v = n - 1; v > 0; v--) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
        List<Integer> answers = new ArrayList<>();
        for (int[] e : events) {
            int v = n + e[1] - 1;
            if (e[0] == 1) {
                top[v] = e[2];
                for (v /= 2; v > 0; v /= 2) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
                continue;
            }
            int mine = top[v], wins = 0;
            while (v > 1) {
                int other = top[v ^ 1];
                if (other > mine || (other == mine && v % 2 == 1)) break;
                wins++;  // viz: win
                v /= 2;
            }
            answers.add(wins);  // viz: tell
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int a : roundsWon(score, events)) sb.append(a).append('\n');
        System.out.print(sb);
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
