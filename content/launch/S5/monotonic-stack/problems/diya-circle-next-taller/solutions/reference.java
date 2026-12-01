import java.io.*;
import java.util.*;

public class Main {
    // For every diya i, the number of steps clockwise to the first strictly taller diya, or -1.
    static int[] stepsToTaller(int[] h) {
        int n = h.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        int[] st = new int[n];  // indices still waiting for a taller diya; heights never go up from bottom to top
        int top = -1;           // st[top] is the top of the stack
        // Walk the circle twice: k = 0 .. 2n-1 visits diya k % n. The second lap only answers, it never pushes.
        for (int k = 0; k < 2 * n; k++) {
            int i = k % n;
            while (top >= 0 && h[st[top]] < h[i]) {  // strictly taller: an equal diya is not an answer
                int j = st[top--];
                ans[j] = k - j;  // viz: answer
            }
            if (k < n) st[++top] = i;  // viz: push
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] h = new int[n];
            for (int i = 0; i < n; i++) h[i] = in.nextInt();
            int[] ans = stepsToTaller(h);
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(ans[i]);
            }
            out.append('\n');
        }
        System.out.print(out);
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
