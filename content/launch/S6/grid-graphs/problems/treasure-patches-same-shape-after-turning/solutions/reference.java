import java.io.*;
import java.util.*;

public class Main {
    // rows holds n strings of # and . . Return {shapes, most}.
    static int[] patchShapes(String[] rows) {
        int n = rows.length, m = rows[0].length();
        char[] cells = String.join("", rows).toCharArray();
        boolean[] seen = new boolean[n * m];
        int[] patch = new int[n * m];
        HashMap<String, Integer> groups = new HashMap<>();
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int most = 0;
        for (int start = 0; start < n * m; start++) {
            if (seen[start] || cells[start] != '#') continue;
            seen[start] = true;
            int size = 0;
            patch[size++] = start;
            for (int head = 0; head < size; head++) {
                int v = patch[head];
                for (int d = 0; d < 4; d++) {
                    int a = v / m + dr[d], b = v % m + dc[d];
                    if (a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] == '#' && !seen[a * m + b]) {
                        seen[a * m + b] = true;
                        patch[size++] = a * m + b;  // viz: grow
                    }
                }
            }
            int[] rowOf = new int[size], colOf = new int[size];
            for (int i = 0; i < size; i++) {
                rowOf[i] = patch[i] / m;
                colOf[i] = patch[i] % m;
            }
            long[] name = null;
            for (int turn = 0; turn < 4; turn++) {
                int lowR = Integer.MAX_VALUE, lowC = Integer.MAX_VALUE;
                for (int i = 0; i < size; i++) {
                    lowR = Math.min(lowR, rowOf[i]);
                    lowC = Math.min(lowC, colOf[i]);
                }
                long[] form = new long[size];
                for (int i = 0; i < size; i++) form[i] = (rowOf[i] - lowR) * 1000000L + colOf[i] - lowC;
                Arrays.sort(form);
                if (name == null || Arrays.compare(form, name) < 0) name = form;
                for (int i = 0; i < size; i++) {
                    int r = rowOf[i];
                    rowOf[i] = colOf[i];
                    colOf[i] = -r;
                }
            }
            most = Math.max(most, groups.merge(Arrays.toString(name), 1, Integer::sum));
        }
        return new int[] {groups.size(), most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        int[] answer = patchShapes(rows);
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
