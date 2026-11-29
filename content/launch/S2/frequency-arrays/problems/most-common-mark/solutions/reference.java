import java.io.*;
import java.util.*;

public class Main {
    static class MarkCount {
        int mark;
        int count;

        MarkCount(int mark, int count) {
            this.mark = mark;
            this.count = count;
        }
    }

    // Marks are 0 to 100, so 101 boxes. Then walk the boxes from small to large
    // and keep the first box with the biggest count: strict > keeps the smallest mark on a tie.
    static MarkCount mostCommonMark(int[] marks) {
        int[] cnt = new int[101];
        for (int i = 0; i < marks.length; i++) {
            int x = marks[i];
            cnt[x]++;  // viz: count
        }
        int best = 0;
        for (int v = 1; v <= 100; v++) {
            if (cnt[v] > cnt[best]) {
                best = v;  // viz: better
            }
        }
        return new MarkCount(best, cnt[best]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        MarkCount r = mostCommonMark(marks);
        System.out.println(r.mark + " " + r.count);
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
