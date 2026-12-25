import java.io.*;
import java.util.*;

public class Main {
    // Return the number of clean rises.
    static long cleanRises(int[] sold) {
        int n = sold.length;
        int[] high = new int[n], low = new int[n];
        int h = 0, l = 0;
        long total = 0;
        for (int j = 0; j < n; j++) {
            int x = sold[j];
            while (h > 0 && sold[high[h - 1]] < x) h--;
            int limit = h == 0 ? -1 : high[h - 1];
            high[h++] = j;
            while (l > 0 && sold[low[l - 1]] >= x) l--;
            low[l++] = j;
            int from = 0, to = l - 1;
            while (from < to) {
                int mid = (from + to) / 2;
                if (low[mid] <= limit) from = mid + 1;
                else to = mid;
            }
            total += l - 1 - from;  // viz: day
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] sold = new int[n];
        for (int i = 0; i < n; i++) sold[i] = in.nextInt();
        System.out.println(cleanRises(sold));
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
