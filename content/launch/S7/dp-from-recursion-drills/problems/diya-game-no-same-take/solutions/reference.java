import java.io.*;
import java.util.*;

public class Main {
    static int firstMove(int n, int[] moves) {
        int[] wins = new int[n + 1], one = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            for (int m : moves) {
                if (m > x) break;
                int y = x - m;
                if (wins[y] == 0 || (wins[y] == 1 && one[y] == m)) {
                    if (wins[x] == 0) one[x] = m;
                    if (++wins[x] == 2) break;
                }
            }  // viz: diyas
        }
        return one[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] moves = new int[k];
        for (int i = 0; i < k; i++) moves[i] = in.nextInt();
        System.out.println(firstMove(n, moves));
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
