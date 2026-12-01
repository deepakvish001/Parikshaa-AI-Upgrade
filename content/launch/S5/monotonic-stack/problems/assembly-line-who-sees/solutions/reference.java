import java.io.*;
import java.util.*;

public class Main {
    // ans[i] = how many students to the right student i can see. i sees j if everybody between
    // them is strictly shorter than both h[i] and h[j].
    static int[] countVisible(int[] h) {
        int n = h.length;
        int[] ans = new int[n];
        // Going from right to left, the stack holds the students that someone further left could
        // still see: from top to bottom their heights strictly go up.
        int[] st = new int[n];
        int top = -1;
        for (int i = n - 1; i >= 0; i--) {
            int seen = 0;
            while (top >= 0 && h[st[top]] < h[i]) {
                // i sees this shorter student, and nobody left of i will: i blocks the view.
                top--;
                seen += 1;  // viz: pop
            }
            if (top >= 0) {
                seen += 1;  // the first student at least as tall as i: seen, and the view stops there
                if (h[st[top]] == h[i]) {
                    // Same height as i: hidden from everybody left of i, so it leaves the stack.
                    top--;  // viz: equal
                }
            }
            ans[i] = seen;  // viz: done
            st[++top] = i;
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
            int[] ans = countVisible(h);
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
