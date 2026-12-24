import java.io.*;
import java.util.*;

public class Main {
    // rows[i] has '1' at j when room i+1 lists room j+1. Return {doubtful pairs, room}.
    static int[] registerCheck(int n, String[] rows) {
        int[] times = new int[n + 1];
        int total = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (rows[i].charAt(j) != rows[j].charAt(i)) {
                    total++;
                    times[i + 1]++;
                    times[j + 1]++;  // viz: bad
                }
            }
        }
        if (total == 0) return new int[] {0, 0};
        int room = 1;
        for (int r = 2; r <= n; r++)
            if (times[r] > times[room]) room = r;
        return new int[] {total, room};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        int[] answer = registerCheck(n, rows);
        System.out.println(answer[0] + " " + answer[1]);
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
