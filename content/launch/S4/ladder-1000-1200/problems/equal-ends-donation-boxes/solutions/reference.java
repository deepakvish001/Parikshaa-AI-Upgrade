import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // front = boxes taken from box 1, back = boxes taken from box n.
        // Totals reach about 10^14, so long.
        int front = 0, back = 0;
        long fsum = 0, bsum = 0, best = 0;
        while (true) {
            if (fsum == bsum) {
                best = fsum;  // viz: fair
            }
            if (front + back == n) break;  // every box is taken: the teams have met
            if (fsum <= bsum) {
                fsum += a[front];
                front++;  // viz: front
            } else {
                back++;
                bsum += a[n - back];  // viz: back
            }
        }
        System.out.println(best);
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
