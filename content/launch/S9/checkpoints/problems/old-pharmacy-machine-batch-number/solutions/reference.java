import java.io.*;
import java.util.*;

public class Main {
    static int hidden, wrongAt, asked, allowed;

    // Is the batch number at most m? At most one answer for a box is false.
    static boolean ask(int m) {
        if (++asked > allowed) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        boolean answer = hidden <= m;
        if (asked == wrongAt) answer = !answer;
        return answer;
    }

    // Return the batch number, using ask(m).
    static int findBatch(int n) {
        int low = 1, high = n;
        boolean lied = false;
        while (low < high) {
            int mid = low + (high - low) / 2;
            boolean first = ask(mid);
            if (!lied) {
                if (ask(mid) != first) {  // viz: twice
                    first = ask(mid);
                    lied = true;
                }
            }
            if (first) high = mid;  // viz: left
            else low = mid + 1;  // viz: right
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            int n = in.nextInt();
            hidden = in.nextInt();
            wrongAt = in.nextInt();
            asked = 0;
            int t = 0;
            while ((1L << t) < n) t++;
            allowed = 2 * t + 1;
            System.out.println(findBatch(n));
        }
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
