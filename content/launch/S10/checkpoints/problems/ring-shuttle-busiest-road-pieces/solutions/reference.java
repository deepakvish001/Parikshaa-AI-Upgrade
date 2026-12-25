import java.io.*;
import java.util.*;

public class Main {
    // guest j goes from stop start[j] to stop end[j]. Return {largest load, pieces with it}.
    static int[] busiestPieces(int n, int[] start, int[] end) {
        int m = start.length;
        long[] marks = new long[4 * m + 2];
        int size = 0;
        marks[size++] = key(0, 0);
        marks[size++] = key(n, 0);
        for (int j = 0; j < m; j++) {
            int a = start[j], b = end[j];
            int cw = (b - a + n) % n;
            int first = a - 1, length = cw;
            if (cw > n - cw) {
                first = b - 1;
                length = n - cw;
            }
            int last = first + length;
            marks[size++] = key(first, 1);
            if (last <= n) {
                marks[size++] = key(last, -1);
            } else {
                marks[size++] = key(n, -1);
                marks[size++] = key(0, 1);
                marks[size++] = key(last - n, -1);
            }
        }
        Arrays.sort(marks, 0, size);
        int best = 0, how = 0, load = 0, seen = 0;
        for (int i = 0; i < size; i++) {
            int at = (int) (marks[i] / 4);
            int change = (int) (marks[i] % 4) - 1;
            int width = at - seen;
            if (width > 0) {
                if (load > best) {
                    best = load;
                    how = width;
                } else if (load == best) {
                    how += width;
                }
            }
            load += change;  // viz: mark
            seen = at;
        }
        return new int[] {best, how};
    }
    static long key(int at, int change) {
        return 4L * at + change + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] start = new int[m], end = new int[m];
        for (int j = 0; j < m; j++) {
            start[j] = in.nextInt();
            end[j] = in.nextInt();
        }
        int[] answer = busiestPieces(n, start, end);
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
