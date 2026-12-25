import java.io.*;
import java.util.*;

public class Main {
    // rides[i] = {s, p, e, q, f}. Return the largest total fare.
    static long bestEarnings(int[][] rides) {
        int n = rides.length;
        int[][] marks = new int[2 * n][];
        int[] keys = new int[n];
        for (int i = 0; i < n; i++) {
            int s = rides[i][0], p = rides[i][1], e = rides[i][2], q = rides[i][3];
            marks[2 * i] = new int[] {s - p, s + p, 1, i};
            marks[2 * i + 1] = new int[] {e - q, e + q, 0, i};
            keys[i] = e + q;
        }
        Arrays.sort(marks, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : x[1] != y[1] ? Integer.compare(x[1], y[1]) : Integer.compare(x[2], y[2]));
        Arrays.sort(keys);
        long[] tree = new long[n + 1], total = new long[n];
        long answer = 0;
        for (int[] mark : marks) {
            int second = mark[1], i = mark[3];
            int low = 0, high = n;
            int want = mark[2] == 1 ? second + 1 : second;
            while (low < high) {
                int mid = (low + high) / 2;
                if (keys[mid] < want) low = mid + 1;
                else high = mid;
            }
            if (mark[2] == 1) {
                long best = 0;
                for (int at = low; at > 0; at &= at - 1) best = Math.max(best, tree[at]);
                total[i] = best + rides[i][4];  // viz: start
            } else {
                for (int at = low + 1; at <= n; at += at & -at) tree[at] = Math.max(tree[at], total[i]);
                answer = Math.max(answer, total[i]);  // viz: end
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] rides = new int[n][5];
        for (int[] ride : rides)
            for (int k = 0; k < 5; k++) ride[k] = in.nextInt();
        System.out.println(bestEarnings(rides));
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
