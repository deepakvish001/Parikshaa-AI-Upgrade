import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of pull requests for each question.
    static int[] meetingLengths(int[] a, int[] s, long[] x) {
        int n = a.length;
        int[][] table = new int[20][];
        table[0] = a;
        for (int k = 1, width = 1; 2 * width <= n; k++, width *= 2) {
            table[k] = new int[table[k - 1].length - width];
            for (int i = 0; i < table[k].length; i++) table[k][i] = Math.max(table[k - 1][i], table[k - 1][i + width]);
        }
        int[] answers = new int[s.length];
        for (int t = 0; t < s.length; t++) {
            int left = s[t] - 1;
            int low = 0, high = n - left;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                int k = 31 - Integer.numberOfLeadingZeros(mid);
                long top = Math.max(table[k][left], table[k][left + mid - (1 << k)]);
                if (top * mid <= x[t]) low = mid;
                else high = mid - 1;
            }
            answers[t] = low;  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], s = new int[q];
        long[] x = new long[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int t = 0; t < q; t++) {
            s[t] = in.nextInt();
            x[t] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int v : meetingLengths(a, s, x)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
