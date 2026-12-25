import java.io.*;
import java.util.*;

public class Main {
    // Batch i has c[i] pallets of level e[i]. Return the n heights.
    static int[] towerHeights(int n, int[] e, int[] c) {
        int[] tower = new int[32 * n + 5];
        int size = 0;
        int[] out = new int[n];
        int[] leftOver = new int[64];
        for (int i = 0; i < n; i++) {
            int level = e[i], amount = c[i], odd = 0;
            while (amount > 0) {
                if (size > 0 && tower[size - 1] == level) {
                    size--;
                    int up = level + 1;
                    while (size > 0 && tower[size - 1] == up) {
                        size--;
                        up++;
                    }
                    tower[size++] = up;
                    amount--;
                }
                if ((amount & 1) == 1) {
                    leftOver[odd++] = level;  // viz: odd
                }
                amount >>= 1;
                level++;
            }
            while (odd > 0) tower[size++] = leftOver[--odd];
            out[i] = size;  // viz: done
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] e = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            e[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : towerHeights(n, e, c)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
