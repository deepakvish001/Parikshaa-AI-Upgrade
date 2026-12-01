import java.io.*;
import java.util.*;

public class Main {
    // Greedy: sort by start. [0, cur) is already covered. Among the shifts that start at or
    // before cur (touching is a smooth handover), take the one that reaches farthest.
    static int fewestCameras(int[][] shifts, int T) {
        Arrays.sort(shifts, (x, y) -> Integer.compare(x[0], y[0]));
        int n = shifts.length;
        int cur = 0, count = 0, i = 0;
        while (cur < T) {
            int reach = cur;
            while (i < n && shifts[i][0] <= cur) {
                int r = shifts[i][1];
                reach = Math.max(reach, r);  // viz: look
                i++;
            }
            if (reach == cur) return -1;  // viz: gap
            cur = reach;
            count++;  // viz: pick
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), T = in.nextInt();
            int[][] shifts = new int[n][2];
            for (int k = 0; k < n; k++) {
                shifts[k][0] = in.nextInt();
                shifts[k][1] = in.nextInt();
            }
            out.append(fewestCameras(shifts, T)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
