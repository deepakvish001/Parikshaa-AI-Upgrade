import java.io.*;
import java.util.*;

public class Main {
    // Return the first mark of the list.
    static int firstMark(int[] a) {
        // TODO: your code here
        return 0;
    }

    // Return the last mark of the list.
    static int lastMark(int[] a) {
        // TODO: your code here
        return 0;
    }

    // Return the middle mark: the one in box (n - 1) / 2.
    static int middleMark(int[] a) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(firstMark(a)).append(' ').append(lastMark(a)).append(' ').append(middleMark(a)).append('\n');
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
