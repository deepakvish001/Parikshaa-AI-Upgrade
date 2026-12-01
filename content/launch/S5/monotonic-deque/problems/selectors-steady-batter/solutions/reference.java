import java.io.*;
import java.util.*;

public class Main {
    // mins[j] = the lowest score in matches j .. j + k - 1 (0-based).
    // The deque is an int array with head and tail: indices whose scores rise from front to back.
    static int[] windowMins(int[] s, int k) {
        int n = s.length;
        int[] mins = new int[n - k + 1];
        int[] dq = new int[n];
        int head = 0, tail = 0;  // the deque is dq[head .. tail - 1]
        for (int i = 0; i < n; i++) {
            while (tail > head && s[dq[tail - 1]] >= s[i]) tail--;  // never the lowest again
            dq[tail++] = i;  // viz: push
            if (dq[head] <= i - k) head++;  // the front match has left the window
            if (i >= k - 1) {
                mins[i - k + 1] = s[dq[head]];  // viz: window
            }
        }
        return mins;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        int[] mins = windowMins(s, k);
        int best = -1, start = 0;
        for (int j = 0; j < mins.length; j++) {
            if (mins[j] > best) {  // strict: on a tie the earlier stretch stays
                best = mins[j];
                start = j;
            }
        }
        System.out.println(best + " " + (start + 1));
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
