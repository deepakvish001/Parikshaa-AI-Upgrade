import java.io.*;
import java.util.*;

public class Main {
    // page is sorted; every number is there twice except one. Return that one.
    static int lonelyToken(int[] page, int size) {
        int lo = 0, hi = size - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            mid -= mid % 2;
            if (page[mid] == page[mid + 1]) lo = mid + 2;  // viz: probe
            else hi = mid;
        }
        return page[lo];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt();
        int[][] pages = new int[d][];
        for (int i = 0; i < d; i++) {
            int k = in.nextInt();
            pages[i] = new int[k];
            for (int j = 0; j < k; j++) pages[i][j] = in.nextInt();
        }
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int[] page = pages[in.nextInt() - 1];
            out.append(lonelyToken(page, page.length)).append('\n');
        }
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
