import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings of . and o. Return the number of hoards with at least k coins.
    static int bigHoards(String[] rows, int k) {
        int n = rows.length, m = rows[0].length();
        boolean[] coin = new boolean[n * m];
        for (int v = 0; v < n * m; v++) coin[v] = rows[v / m].charAt(v % m) == 'o';
        int answer = 0;
        int[] todo = new int[n * m];
        for (int start = 0; start < n * m; start++) {
            if (!coin[start]) continue;
            coin[start] = false;
            int top = 0, found = 0;
            todo[top++] = start;
            while (top > 0) {
                int v = todo[--top];
                found++;  // viz: dig
                int r = v / m, c = v % m;
                for (int a = r - 1; a <= r + 1; a++) {
                    for (int b = c - 1; b <= c + 1; b++) {
                        if (a >= 0 && a < n && b >= 0 && b < m && coin[a * m + b]) {
                            coin[a * m + b] = false;
                            todo[top++] = a * m + b;
                        }
                    }
                }
            }
            if (found >= k) answer++;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        int k = in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        System.out.println(bigHoards(rows, k));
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
