import java.io.*;
import java.util.*;

public class Main {
    // plan holds n strings of . and #. Return {halls, biggest}.
    static int[] hallSummary(String[] plan) {
        int n = plan.length, m = plan[0].length();
        boolean[] free = new boolean[n * m];
        for (int v = 0; v < n * m; v++) free[v] = plan[v / m].charAt(v % m) == '.';
        int halls = 0, biggest = 0;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int[] todo = new int[n * m];
        for (int start = 0; start < n * m; start++) {
            if (!free[start]) continue;
            halls++;
            free[start] = false;
            int top = 0, cells = 0;
            todo[top++] = start;
            while (top > 0) {
                int v = todo[--top];
                cells++;  // viz: visit
                for (int d = 0; d < 4; d++) {
                    int a = v / m + dr[d], b = v % m + dc[d];
                    if (a >= 0 && a < n && b >= 0 && b < m && free[a * m + b]) {
                        free[a * m + b] = false;
                        todo[top++] = a * m + b;
                    }
                }
            }
            biggest = Math.max(biggest, cells);
        }
        return new int[] {halls, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] plan = new String[n];
        for (int i = 0; i < n; i++) plan[i] = in.next();
        int[] answer = hallSummary(plan);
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
