import java.io.*;
import java.util.*;

public class Main {
    // xs[i] and ks[i] belong to visitor i. Return the prize of each visitor.
    static int[] kthPrizes(int[] coupons, int[] xs, int[] ks) {
        int size = 30 * coupons.length + 2;
        int[][] child = new int[size][2];
        int[] below = new int[size];
        int nodes = 1, held = 0;
        for (int c : coupons) {
            int node = 1;
            for (int b = 29; b >= 0; b--) {
                int bit = (c >> b) & 1;
                if (child[node][bit] == 0) child[node][bit] = ++nodes;
                node = child[node][bit];
                below[node]++;
            }
            held++;  // viz: add
        }
        int[] answer = new int[xs.length];
        for (int i = 0; i < xs.length; i++) {
            int node = 1, prize = 0, left = ks[i];
            for (int b = 29; b >= 0; b--) {
                int bit = (xs[i] >> b) & 1;
                int high = child[node][bit ^ 1];
                if (below[high] >= left) {
                    node = high;
                    prize |= 1 << b;
                } else {
                    left -= below[high];
                    node = child[node][bit];
                }
            }
            answer[i] = prize;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] coupons = new int[n];
        for (int i = 0; i < n; i++) coupons[i] = in.nextInt();
        int[] xs = new int[q];
        int[] ks = new int[q];
        for (int i = 0; i < q; i++) {
            xs[i] = in.nextInt();
            ks[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int prize : kthPrizes(coupons, xs, ks)) out.append(prize).append('\n');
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
