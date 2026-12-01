import java.io.*;
import java.util.*;

public class Main {
    // best[s] = the brightest diya in the arc s, s + 1, ..., s + k - 1, going round the circle.
    // Walk the circle "twice": virtual index i stands for diya i % n. The deque is an int array with head
    // and tail, holding virtual indices whose brightness falls from front to back.
    static int[] arcMax(int[] b, int k) {
        int n = b.length;
        int[] best = new int[n];
        int[] dq = new int[n + k];
        int head = 0, tail = 0;  // the deque is dq[head .. tail - 1]
        for (int i = 0; i < n + k - 1; i++) {
            while (tail > head && b[dq[tail - 1] % n] <= b[i % n]) tail--;
            dq[tail++] = i;  // viz: push
            if (dq[head] <= i - k) head++;  // that diya is no longer in the arc
            if (i >= k - 1) {
                best[i - k + 1] = b[dq[head] % n];  // viz: arc
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[] best = arcMax(b, k);
        StringBuilder out = new StringBuilder();
        for (int s = 0; s < n; s++) {
            if (s > 0) out.append(' ');
            out.append(best[s]);
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
