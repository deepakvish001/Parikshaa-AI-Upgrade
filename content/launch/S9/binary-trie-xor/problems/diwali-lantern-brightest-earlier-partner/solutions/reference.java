import java.io.*;
import java.util.*;

public class Main {
    // Return {glow, ways} for each lantern.
    static int[][] brightestPartners(int n, int[] code) {
        int[][] child = new int[30 * n + 2][2];
        int[] through = new int[30 * n + 2];
        int nodes = 1;
        int[][] answer = new int[n][];
        for (int i = 0; i < n; i++) {
            int value = code[i];
            if (i == 0) {
                answer[i] = new int[] {-1, 0};
            } else {
                int node = 1, glow = 0;
                for (int b = 29; b >= 0; b--) {
                    int want = ((value >> b) & 1) ^ 1;
                    if (child[node][want] != 0) glow |= 1 << b;
                    else want ^= 1;
                    node = child[node][want];
                }
                answer[i] = new int[] {glow, through[node]};  // viz: ask
            }
            int node = 1;
            for (int b = 29; b >= 0; b--) {
                int bit = (value >> b) & 1;
                if (child[node][bit] == 0) child[node][bit] = ++nodes;
                node = child[node][bit];
                through[node]++;
            }
            int added = i + 1;  // viz: add
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] code = new int[n];
        for (int i = 0; i < n; i++) code[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : brightestPartners(n, code)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
