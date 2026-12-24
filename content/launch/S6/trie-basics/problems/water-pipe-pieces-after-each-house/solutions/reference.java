import java.io.*;
import java.util.*;

public class Main {
    static int[] pipePieces(char[] kinds, String[] ways) {
        int total = 1;
        for (String way : ways) total += way.length();
        int[][] nxt = new int[total][26];
        int[] used = new int[total];
        int[] totals = new int[ways.length];
        int made = 1, pieces = 0;
        for (int i = 0; i < ways.length; i++) {
            int node = 0;
            for (int j = 0; j < ways[i].length(); j++) {
                int c = ways[i].charAt(j) - 'a';
                if (nxt[node][c] == 0) nxt[node][c] = made++;
                node = nxt[node][c];
                if (kinds[i] == '+') {
                    if (++used[node] == 1) pieces++;
                } else {
                    if (--used[node] == 0) pieces--;
                }
            }
            totals[i] = pieces;  // viz: change
        }
        return totals;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] kinds = new char[q];
        String[] ways = new String[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next().charAt(0);
            ways[i] = in.next();
        }
        StringBuilder out = new StringBuilder();
        for (int x : pipePieces(kinds, ways)) out.append(x).append('\n');
        System.out.print(out);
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
