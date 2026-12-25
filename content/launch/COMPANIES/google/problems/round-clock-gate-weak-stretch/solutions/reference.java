import java.io.*;
import java.util.*;

public class Main {
    // shifts[i] = {s, e}. Return {first minute, length}.
    static int[] weakStretch(int m, int k, int[][] shifts) {
        long[] events = new long[shifts.length * 4 + 1];
        int size = 0;
        events[size++] = (long) m * 4 + 1;
        for (int[] shift : shifts) {
            int s = shift[0], e = shift[1];
            events[size++] = (long) s * 4 + 2;
            if (s < e) {
                events[size++] = (long) e * 4;
            } else {
                events[size++] = (long) m * 4;
                events[size++] = 2;
                events[size++] = (long) e * 4;
            }
        }
        Arrays.sort(events, 0, size);
        int[][] weak = new int[size + 1][2];
        int count = 0, guards = 0, prev = 0;
        for (int i = 0; i < size; i++) {
            int at = (int) (events[i] / 4);
            if (at > prev && guards < k) {  // viz: sweep
                if (count > 0 && weak[count - 1][1] == prev) {
                    weak[count - 1][1] = at;
                } else {
                    weak[count][0] = prev;
                    weak[count][1] = at;
                    count++;
                }
            }
            prev = at;
            guards += (int) (events[i] % 4) - 1;
        }
        if (count == 0) return new int[] {-1, 0};
        boolean joined = count > 1 && weak[0][0] == 0 && weak[count - 1][1] == m;
        int start = -1, length = 0;
        for (int i = joined ? 1 : 0; i < count; i++) {
            int len = weak[i][1] - weak[i][0];
            if (joined && i == count - 1) len += weak[0][1];
            if (len > length) {
                length = len;
                start = weak[i][0];
            }
        }
        return new int[] {start, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt(), n = in.nextInt();
        int[][] shifts = new int[n][2];
        for (int i = 0; i < n; i++) {
            shifts[i][0] = in.nextInt();
            shifts[i][1] = in.nextInt();
        }
        int[] answer = weakStretch(m, k, shifts);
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
