import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings. Return {row, column, neighbours}.
    static int[] busiestRoom(String[] rows) {
        int n = rows.length, m = rows[0].length();
        char[] cells = String.join("", rows).toCharArray();
        int[] lab = new int[n * m], first = new int[n * m], todo = new int[n * m];
        for (int v = 0; v < n * m; v++) lab[v] = -1;
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int rooms = 0;
        for (int start = 0; start < n * m; start++) {
            if (lab[start] >= 0) continue;
            int room = rooms++;
            first[room] = start;
            lab[start] = room;
            int top = 0;
            todo[top++] = start;
            while (top > 0) {
                int v = todo[--top];
                for (int d = 0; d < 4; d++) {
                    int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                    if (a >= 0 && a < n && b >= 0 && b < m && lab[u] < 0 && cells[u] == cells[v]) {
                        lab[u] = room;
                        todo[top++] = u;
                    }
                }
            }
        }
        long[] links = new long[4 * n * m];
        int size = 0;
        for (int v = 0; v < n * m; v++) {
            int[] next = {v % m + 1 < m ? v + 1 : -1, v + m < n * m ? v + m : -1};
            for (int u : next) {
                if (u >= 0 && lab[u] != lab[v]) {
                    links[size++] = (long) lab[v] * rooms + lab[u];
                    links[size++] = (long) lab[u] * rooms + lab[v];  // viz: link
                }
            }
        }
        Arrays.sort(links, 0, size);
        int[] degree = new int[rooms];
        for (int i = 0; i < size; i++)
            if (i == 0 || links[i] != links[i - 1]) degree[(int) (links[i] / rooms)]++;
        int best = 0;
        for (int room = 1; room < rooms; room++)
            if (degree[room] > degree[best]) best = room;
        return new int[] {first[best] / m + 1, first[best] % m + 1, degree[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        int[] answer = busiestRoom(rows);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
