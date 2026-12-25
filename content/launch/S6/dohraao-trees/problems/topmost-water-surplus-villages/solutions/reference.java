import java.io.*;
import java.util.*;

public class Main {
    static int[] surplusBoards(int n, int[] parent, int[] w) {
        long[] total = new long[n + 1];
        for (int i = 1; i <= n; i++) total[i] = w[i];
        for (int i = n; i > 1; i--) {
            total[parent[i]] += total[i];  // viz: add
        }
        boolean[] inside = new boolean[n + 1];
        int boards = 0, covered = 0;
        for (int i = 1; i <= n; i++) {
            if (i > 1 && inside[parent[i]]) {
                inside[i] = true;
            } else if (total[i] >= 0) {
                inside[i] = true;
                boards++;
            }
            if (inside[i]) covered++;
        }
        return new int[] {boards, covered};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] answer = surplusBoards(n, parent, w);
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
