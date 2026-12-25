import java.io.*;
import java.util.*;

public class Main {
    static char gauge(String[] rows, int a, int b) {
        return rows[Math.max(a, b) - 2].charAt(Math.min(a, b) - 1);
    }

    // rows[i - 2].charAt(j - 1) is the gauge between stations j < i. Return the order.
    static int[] tourOrder(int n, String[] rows) {
        int[] line = new int[n];
        line[0] = 1;
        int size = 1, turn = 0;
        for (int v = 2; v <= n; v++) {
            int s = line[turn];
            if (gauge(rows, s, v) == 'B') {  // viz: add
                System.arraycopy(line, turn + 1, line, turn + 2, size - turn - 1);
                line[++turn] = v;
                size++;
                if (turn + 1 < size && gauge(rows, v, line[turn + 1]) == 'B') turn++;
            } else {
                System.arraycopy(line, turn, line, turn + 1, size - turn);
                line[turn] = v;
                size++;
                if (turn > 0 && gauge(rows, line[turn - 1], v) == 'M') turn--;
            }
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] rows = new String[n - 1];
        for (int i = 0; i < n - 1; i++) rows[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : tourOrder(n, rows)) out.append(x).append(' ');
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
