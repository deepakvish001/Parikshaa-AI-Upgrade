import java.io.*;
import java.util.*;

public class Main {
    // Returns the chosen grades, or an empty array if it is impossible.
    static long[] bestRow(int k, long g, long[] a) {
        int n = a.length;
        if ((k - 1) * g + 1 > n) return new long[0];
        int[] line = new int[n];
        int head = 0, size = 0;
        long pushed = 0, low = 0;
        long[] row = new long[k];
        for (int t = 0; t < k; t++) {
            long high = n - 1 - (k - 1 - t) * g;
            while (pushed <= high) {
                while (size > head && a[line[size - 1]] < a[(int) pushed]) size--;
                line[size++] = (int) pushed;
                pushed++;
            }
            while (line[head] < low) head++;
            int at = line[head];
            row[t] = a[at];  // viz: pick
            low = at + g;
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long g = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] row = bestRow(k, g, a);
        if (row.length == 0) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < row.length; i++) out.append(row[i]).append(i + 1 < row.length ? " " : "\n");
            System.out.print(out);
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
