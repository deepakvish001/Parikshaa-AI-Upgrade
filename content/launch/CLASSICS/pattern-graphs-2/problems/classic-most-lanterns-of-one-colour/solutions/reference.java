import java.io.*;
import java.util.*;

public class Main {
    // s.charAt(i - 1) is the colour of stall i; each lane is {u, v}. Return the score, or -1.
    static int mostSameColour(int n, String s, int[][] lanes) {
        List<List<Integer>> go = new ArrayList<>();
        for (int x = 0; x <= n; x++) go.add(new ArrayList<>());
        int[] waiting = new int[n + 1];
        for (int[] lane : lanes) {
            go.get(lane[0]).add(lane[1]);
            waiting[lane[1]]++;
        }
        int[][] seen = new int[n + 1][26];
        int[] order = new int[n];
        int size = 0;
        for (int u = 1; u <= n; u++)
            if (waiting[u] == 0) order[size++] = u;
        int best = 0;
        for (int head = 0; head < size; head++) {
            int u = order[head];
            int colour = s.charAt(u - 1) - 'a';
            seen[u][colour]++;
            best = Math.max(best, seen[u][colour]);  // viz: take
            for (int v : go.get(u)) {
                for (int c = 0; c < 26; c++) seen[v][c] = Math.max(seen[v][c], seen[u][c]);
                if (--waiting[v] == 0) order[size++] = v;
            }
        }
        return size == n ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String s = in.next();
        int[][] lanes = new int[m][2];
        for (int[] lane : lanes) {
            lane[0] = in.nextInt();
            lane[1] = in.nextInt();
        }
        System.out.println(mostSameColour(n, s, lanes));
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
