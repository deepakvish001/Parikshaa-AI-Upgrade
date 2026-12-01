import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int count = 1;   // the first checkpoint is always chosen
        int last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
        int end = h[0];  // height of the last chosen checkpoint
        for (int i = 1; i < n; i++) {
            if (h[i] == h[i - 1]) continue;   // a flat step is neither up nor down
            int s = h[i] > h[i - 1] ? 1 : -1;
            if (s != last) {
                count++;
                last = s;
                end = h[i];   // viz: turn
            } else {
                end = h[i];   // viz: slide
            }
        }
        System.out.println(count);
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
