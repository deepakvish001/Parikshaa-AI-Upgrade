import java.io.*;
import java.util.*;

public class Main {
    static long aislePairs(int N, char[] doors, int[] times, int[] rows) {
        int m = doors.length, f = 0, r = 0, size = 1;
        long[] front = new long[m], rear = new long[m];
        long shift = 1L << 32;
        for (int i = 0; i < m; i++) {
            int t = times[i], a = rows[i];
            if (doors[i] == 'F') {
                front[f++] = t * shift + t + 2 * a;
                size = Math.max(size, t + 2 * a + 1);
            } else {
                rear[r++] = (t - 2L * a + N + 1) * shift + t + N + 1;
            }
        }
        java.util.Arrays.sort(front, 0, f);
        java.util.Arrays.sort(rear, 0, r);
        int[] tree = new int[size + 1];
        long total = 0;
        int nxt = 0;
        for (int q = 0; q < r; q++) {
            long limit = rear[q] >> 32;
            int low = (int) (rear[q] & (shift - 1));
            while (nxt < f && (front[nxt] >> 32) <= limit) {
                for (int i = (int) (front[nxt] & (shift - 1)); i <= size; i += i & -i) tree[i]++;  // viz: add
                nxt++;
            }
            long below = 0;
            for (int i = Math.min(low - 1, size); i > 0; i -= i & -i) below += tree[i];
            total += nxt - below;  // viz: ask
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), N = in.nextInt();
        char[] doors = new char[m];
        int[] times = new int[m], rows = new int[m];
        for (int i = 0; i < m; i++) {
            doors[i] = in.next().charAt(0);
            times[i] = in.nextInt();
            rows[i] = in.nextInt();
        }
        System.out.println(aislePairs(N, doors, times, rows));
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
