import java.io.*;
import java.util.*;

public class Main {
    // Past visit i covers days first[i]..last[i]. Return one answer for every day in starts.
    static int[] longestStays(int[] first, int[] last, int w, int l, int[] starts) {
        int n = first.length;
        int[] pre = new int[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + last[i] - first[i] + 1;
        int total = pre[n];
        int[] answers = new int[starts.length];
        for (int k = 0; k < starts.length; k++) {
            int s = starts[k];
            int lo = 0, hi = l;
            while (lo < hi) {
                int mid = lo + (hi - lo + 1) / 2;
                int edge = s - w + mid;
                int left = 0, right = n;
                while (left < right) {
                    int m = (left + right) >>> 1;
                    if (first[m] < edge) left = m + 1;
                    else right = m;
                }
                int i = left;
                int before = i > 0 ? pre[i - 1] + Math.min(last[i - 1], edge - 1) - first[i - 1] + 1 : 0;
                if (total - before + mid <= l) {  // viz: try
                    lo = mid;
                } else {
                    hi = mid - 1;
                }
            }
            answers[k] = lo;  // viz: got
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), w = in.nextInt(), l = in.nextInt();
        int[] first = new int[n], last = new int[n], starts = new int[q];
        for (int i = 0; i < n; i++) {
            first[i] = in.nextInt();
            last[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) starts[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : longestStays(first, last, w, l, starts)) out.append(x).append(' ');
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
