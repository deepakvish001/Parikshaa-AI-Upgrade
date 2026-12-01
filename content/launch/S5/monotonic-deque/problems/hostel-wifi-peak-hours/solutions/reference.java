import java.io.*;
import java.util.*;

public class Main {
    // peaks[j] = the peak hour (0-based index) of hours j .. j + k - 1: the highest usage, the earliest on ties.
    // The deque is an int array with head and tail; usage never rises from front to back, older equal in front.
    static int[] windowPeaks(int[] u, int k) {
        int n = u.length;
        int[] peaks = new int[n - k + 1];
        int[] dq = new int[n];
        int head = 0, tail = 0;  // the deque is dq[head .. tail - 1]
        for (int i = 0; i < n; i++) {
            while (tail > head && u[dq[tail - 1]] < u[i]) tail--;  // strictly lower: never a peak again
            dq[tail++] = i;  // viz: push
            if (dq[head] <= i - k) head++;  // the front hour has left the window
            if (i >= k - 1) {
                peaks[i - k + 1] = dq[head];  // viz: window
            }
        }
        return peaks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n];
        for (int i = 0; i < n; i++) u[i] = in.nextInt();
        int[] peaks = windowPeaks(u, k);
        StringBuilder list = new StringBuilder();
        int count = 0, last = -1;
        for (int p : peaks) {
            // The peak index never goes back, so equal hours come one after another.
            if (p + 1 != last) {
                if (count > 0) list.append(' ');
                list.append(p + 1);
                last = p + 1;
                count++;
            }
        }
        System.out.print(count + "\n" + list + "\n");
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
