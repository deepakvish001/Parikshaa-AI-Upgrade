import java.io.*;
import java.util.*;

public class Main {
    // {number of pots, smallest total cost}
    static long[] bestDisplay(int n, int[] s, int[] c) {
        int[] sizes = s.clone();
        Arrays.sort(sizes);
        int m = 0;
        for (int x : sizes)
            if (m == 0 || sizes[m - 1] != x) sizes[m++] = x;
        int[] len = new int[m + 1];
        long[] cost = new long[m + 1];
        int bestLen = 0;
        long bestCost = 0;
        for (int i = 0; i < n; i++) {
            int at = Arrays.binarySearch(sizes, 0, m, s[i]);
            int length = 0;
            long paid = 0;
            for (int k = at; k > 0; k &= k - 1)
                if (len[k] > length || (len[k] == length && cost[k] < paid)) {
                    length = len[k];
                    paid = cost[k];
                }
            length++;
            paid += c[i];  // viz: place
            if (length > bestLen || (length == bestLen && paid < bestCost)) {
                bestLen = length;
                bestCost = paid;
            }
            for (int k = at + 1; k <= m; k += k & -k)
                if (length > len[k] || (length == len[k] && paid < cost[k])) {
                    len[k] = length;
                    cost[k] = paid;
                }
        }
        return new long[] {bestLen, bestCost};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        long[] answer = bestDisplay(n, s, c);
        System.out.println(answer[0] + " " + answer[1]);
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
