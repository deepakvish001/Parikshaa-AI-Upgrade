import java.io.*;
import java.util.*;

public class Main {
    static int[] x;
    static long[] boxes, moment;

    static long cost(int l, int r, int k) {
        int m = Math.min(Math.max(k, l - 1), r);
        long left = x[k] * (boxes[m + 1] - boxes[l]) - (moment[m + 1] - moment[l]);
        long right = moment[r + 1] - moment[m + 1] - x[k] * (boxes[r + 1] - boxes[m + 1]);
        return left + right;
    }

    // Return {length, start} with posts numbered from 1.
    static int[] longestRun(long B, int[] pos, int[] w, int[] f) {
        x = pos;
        int n = x.length;
        boxes = new long[n + 1];
        moment = new long[n + 1];
        for (int i = 0; i < n; i++) {
            boxes[i + 1] = boxes[i] + w[i];
            moment[i + 1] = moment[i] + (long) w[i] * x[i];
        }
        int[] before = new int[n], after = new int[n];
        for (int i = 0, last = -1; i < n; i++) {
            if (f[i] == 1) last = i;
            before[i] = last;
        }
        for (int i = n - 1, last = -1; i >= 0; i--) {
            if (f[i] == 1) last = i;
            after[i] = last;
        }
        int best = 0, start = 0, l = 0;
        for (int r = 0; r < n; r++) {
            while (l <= r) {
                long half = (boxes[l] + boxes[r + 1] + 1) / 2;
                int a = l + 1, b = r + 1;
                while (a < b) {
                    int c = (a + b) / 2;
                    if (boxes[c] < half) a = c + 1;
                    else b = c;
                }
                int leftRoom = before[a - 1], rightRoom = after[a - 1];
                if (leftRoom >= 0 && cost(l, r, leftRoom) <= B) break;
                if (rightRoom >= 0 && cost(l, r, rightRoom) <= B) break;
                l++;  // viz: drop
            }
            if (r - l + 1 > best) {
                best = r - l + 1; start = l + 1;  // viz: best
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long B = in.nextLong();
        int[] x = new int[n], w = new int[n], f = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        int[] r = longestRun(B, x, w, f);
        System.out.println(r[0] + " " + r[1]);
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
