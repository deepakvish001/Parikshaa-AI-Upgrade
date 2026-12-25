import java.io.*;
import java.util.*;

public class Main {
    // buffer[j] is the spare time after flight j+1. queries[k] = {i, d}, i from 1. Return {late flights, total minutes}.
    static long[][] knockOn(int n, int[] buffer, int[][] queries) {
        long[] before = new long[n];
        long[] running = new long[n + 1];
        for (int j = 1; j < n; j++) before[j] = before[j - 1] + buffer[j - 1];
        for (int j = 0; j < n; j++) running[j + 1] = running[j] + before[j];
        long[][] answers = new long[queries.length][2];
        for (int k = 0; k < queries.length; k++) {
            int first = queries[k][0] - 1;
            long d = queries[k][1];
            int low = first, stop = n;
            while (low < stop) {
                int mid = (low + stop) / 2;
                if (before[mid] < before[first] + d) low = mid + 1;
                else stop = mid;
            }
            long late = stop - first;
            long total = late * (d + before[first]) - (running[stop] - running[first]);  // viz: ask
            answers[k][0] = late;
            answers[k][1] = total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] buffer = new int[n - 1];
        for (int j = 0; j < n - 1; j++) buffer[j] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] a : knockOn(n, buffer, queries)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
