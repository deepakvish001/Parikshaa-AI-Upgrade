import java.io.*;
import java.util.*;

public class Main {
    // shelf holds the codes as they stand now. Return the place from 1, or -1.
    static int findBook(int[] shelf, int code) {
        int low = 0, high = shelf.length - 1;
        while (low <= high) {
            int mid = (low + high) / 2;  // viz: probe
            for (int at : new int[] {mid, mid - 1, mid + 1}) {
                if (at >= low && at <= high && shelf[at] == code) return at + 1;
            }
            if (code < shelf[mid]) high = mid - 2;
            else low = mid + 2;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] shelf = new int[n];
        for (int i = 0; i < n; i++) shelf[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) out.append(findBook(shelf, in.nextInt())).append('\n');
        System.out.print(out);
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
