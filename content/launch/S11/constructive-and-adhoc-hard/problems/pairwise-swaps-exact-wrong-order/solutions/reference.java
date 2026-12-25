import java.io.*;
import java.util.*;

public class Main {
    // Return the row after disjoint exchanges with exactly K wrong pairs, or an empty array if impossible.
    static int[] pairSwaps(int n, long K) {
        long most = (long) n * (n - 1) / 2;
        if (K > most || (n % 2 == 1 && n >= 3 && K == most - 1)) return new int[0];
        int[] row = new int[n];
        for (int i = 0; i < n; i++) row[i] = i + 1;
        int l = 0, r = n - 1;
        while (K > 0) {
            long size = r - l + 1;
            if (size == 4 && (K == 2 || K == 4)) {
                if (K == 2) {
                    swap(row, l, l + 1);
                    swap(row, l + 2, l + 3);
                } else {
                    swap(row, l, l + 2);
                    swap(row, l + 1, l + 3);
                }
                break;
            }
            long smaller = (size - 1) * (size - 2) / 2;
            boolean hole = (size - 1) % 2 == 1 && size >= 4 && K == smaller - 1;
            if (K <= smaller && !hole) {
                r--;  // viz: drop
            } else {
                swap(row, l, r);  // viz: swap
                K -= 2 * size - 3;
                l++;
                r--;
            }
        }
        return row;
    }

    static void swap(int[] row, int i, int j) {
        int x = row[i];
        row[i] = row[j];
        row[j] = x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long K = in.nextLong();
            int[] row = pairSwaps(n, K);
            if (row.length == 0) out.append(-1);
            for (int i = 0; i < row.length; i++) out.append(i > 0 ? " " : "").append(row[i]);
            out.append('\n');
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
