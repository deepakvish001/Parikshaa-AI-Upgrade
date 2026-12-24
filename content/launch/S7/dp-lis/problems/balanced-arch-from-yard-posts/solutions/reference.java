import java.io.*;
import java.util.*;

public class Main {
    // {number of posts, position of the top post}
    static int[] bestArch(int n, int[] h) {
        int[] right = new int[n], left = new int[n], ends = new int[n];
        for (int side = 0; side < 2; side++) {
            int size = 0;
            for (int step = 0; step < n; step++) {
                int i = side == 0 ? n - 1 - step : step;
                int lo = 0, hi = size;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (ends[mid] < h[i]) lo = mid + 1;
                    else hi = mid;
                }
                ends[lo] = h[i];
                if (lo == size) size++;
                if (side == 0) right[i] = lo + 1;
                else left[i] = lo + 1;
            }
        }
        int best = 0, where = 0;
        for (int i = 0; i < n; i++) {
            int size = 2 * Math.min(left[i], right[i]) - 1;  // viz: top
            if (size > best) {
                best = size;
                where = i + 1;
            }
        }
        return new int[] {best, where};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[] answer = bestArch(n, h);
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
