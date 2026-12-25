import java.io.*;
import java.util.*;

public class Main {
    // offers holds {l, r, d}. Return {number of loss items, first loss item or 0}.
    static int[] lossItems(long[] margin, int[][] offers) {
        int n = margin.length;
        long[] change = new long[n + 2];
        for (int[] o : offers) {
            change[o[0]] += o[2];
            change[o[1] + 1] -= o[2];
        }
        long cut = 0;
        int lost = 0, first = 0;
        for (int item = 1; item <= n; item++) {
            cut += change[item];  // viz: walk
            if (cut > margin[item - 1]) {
                lost++;  // viz: loss
                if (first == 0) first = item;
            }
        }
        return new int[] {lost, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] margin = new long[n];
        for (int i = 0; i < n; i++) margin[i] = in.nextLong();
        int[][] offers = new int[q][3];
        for (int i = 0; i < q; i++) for (int j = 0; j < 3; j++) offers[i][j] = in.nextInt();
        int[] answer = lossItems(margin, offers);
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
