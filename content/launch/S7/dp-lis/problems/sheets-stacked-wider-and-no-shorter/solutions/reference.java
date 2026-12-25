import java.io.*;
import java.util.*;

public class Main {
    // The largest number of boards in one stack.
    static int tallestStack(int n, int[] w, int[] h) {
        long[] boards = new long[n];
        for (int i = 0; i < n; i++) boards[i] = ((long) w[i] << 32) | h[i];
        Arrays.sort(boards);
        int[] ends = new int[n], found = new int[n];
        int size = 0;
        for (int i = 0, j = 0; i < n; i = j) {
            for (j = i; j < n && boards[j] >> 32 == boards[i] >> 32; j++) {
                int tall = (int) boards[j];
                int lo = 0, hi = size;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (ends[mid] <= tall) lo = mid + 1;
                    else hi = mid;
                }
                found[j] = lo;  // viz: measure
            }
            for (int t = i; t < j; t++) {
                int tall = (int) boards[t], k = found[t];
                if (k == size) ends[size++] = tall;
                else if (tall < ends[k]) ends[k] = tall;
            }
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        System.out.println(tallestStack(n, w, h));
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
