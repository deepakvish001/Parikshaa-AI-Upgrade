import java.io.*;
import java.util.*;

public class Main {
    static long bestCrewScore(String[] drivers, String[] conductors) {
        int size = 1;
        for (String s : drivers) size += s.length();
        for (String s : conductors) size += s.length();
        int[][] nxt = new int[size][26];
        int[][] passing = new int[2][size];
        int used = 1;
        for (int side = 0; side < 2; side++) {
            for (String code : side == 0 ? drivers : conductors) {
                int node = 0;
                for (int i = 0; i < code.length(); i++) {
                    int c = code.charAt(i) - 'a';
                    if (nxt[node][c] == 0) nxt[node][c] = used++;
                    node = nxt[node][c];
                    passing[side][node]++;
                }
            }
        }
        long total = 0;
        for (int node = 1; node < used; node++) {
            total += Math.min(passing[0][node], passing[1][node] / 2);  // viz: node
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] drivers = new String[n];
        String[] conductors = new String[m];
        for (int i = 0; i < n; i++) drivers[i] = in.next();
        for (int i = 0; i < m; i++) conductors[i] = in.next();
        System.out.println(bestCrewScore(drivers, conductors));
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
