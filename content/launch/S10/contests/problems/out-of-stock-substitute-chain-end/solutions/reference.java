import java.io.*;
import java.util.*;

public class Main {
    // s[i] is the substitute of product i (1..n); stock.charAt(i) is '1' or '0'. Return n answers.
    static int[] finalItem(int n, int[] s, String stock) {
        int[] answer = new int[n + 1], place = new int[n + 1], path = new int[n + 1];
        Arrays.fill(place, -1);
        for (int start = 1; start <= n; start++) {
            int len = 0;
            int x = start;
            while (answer[x] == 0 && stock.charAt(x) == '0' && place[x] < 0) {
                place[x] = len;
                path[len++] = x;  // viz: walk
                x = s[x];
            }
            int found;
            if (answer[x] != 0) {
                found = answer[x];
            } else if (stock.charAt(x) == '1') {
                found = answer[x] = x;
            } else {
                found = -(len - place[x]);
            }
            for (int i = 0; i < len; i++) answer[path[i]] = found;
        }
        return Arrays.copyOfRange(answer, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n + 1];
        for (int i = 1; i <= n; i++) s[i] = in.nextInt();
        String stock = "0" + in.next();
        int[] out = finalItem(n, s, stock);
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) line.append(' ');
            line.append(out[i]);
        }
        System.out.println(line);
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
