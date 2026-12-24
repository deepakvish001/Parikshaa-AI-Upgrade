import java.io.*;
import java.util.*;

public class Main {
    // winner[i] won match i + 1. Each query is {t, l, k}.
    static int[] winMatches(int[] winner, int[][] queries) {
        List<List<Integer>> wins = new ArrayList<>();
        for (int i = 0; i <= winner.length; i++) wins.add(new ArrayList<>());
        for (int match = 1; match <= winner.length; match++) {
            wins.get(winner[match - 1]).add(match);  // viz: keep
        }
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            List<Integer> days = wins.get(queries[i][0]);
            int found = Collections.binarySearch(days, queries[i][1]);
            int at = (found >= 0 ? found : -found - 1) + queries[i][2] - 1;
            answers[i] = at < days.size() ? days.get(at) : -1;  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] winner = new int[n];
        for (int i = 0; i < n; i++) winner[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int i = 0; i < q; i++) {
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : winMatches(winner, queries)) out.append(a).append(' ');
        System.out.println(out.toString().trim());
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
