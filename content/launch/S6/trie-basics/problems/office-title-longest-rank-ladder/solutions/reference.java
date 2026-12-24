import java.io.*;
import java.util.*;

public class Main {
    // Returns the number of titles and, in last[0], the last title.
    static int longestLadder(String[] titles, String[] last) {
        int size = 1;
        for (String title : titles) size += title.length();
        int[][] nxt = new int[size][26];
        int[] end = new int[size];
        int used = 1;
        for (String title : titles) {
            int node = 0;
            for (int i = 0; i < title.length(); i++) {
                int c = title.charAt(i) - 'a';
                if (nxt[node][c] == 0) nxt[node][c] = used++;
                node = nxt[node][c];
            }
            end[node] = 1;
        }
        int best = 0;
        last[0] = "";
        for (String title : titles) {
            int node = 0, rungs = 0;
            for (int i = 0; i < title.length(); i++) {
                node = nxt[node][title.charAt(i) - 'a'];
                rungs += end[node];
            }
            if (rungs > best || (rungs == best && title.compareTo(last[0]) < 0)) {  // viz: check
                best = rungs;
                last[0] = title;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] titles = new String[n];
        for (int i = 0; i < n; i++) titles[i] = in.next();
        String[] last = new String[1];
        int best = longestLadder(titles, last);
        System.out.println(best + " " + last[0]);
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
