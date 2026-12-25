import java.io.*;
import java.util.*;

public class Main {
    // pairs[i] is {a, b}. Return {student, count}.
    static int[] whoMoves(int n, int[][] pairs) {
        int[] degree = new int[n + 1];
        int[] alone = new int[n + 1];
        for (int[] p : pairs) {
            degree[p[0]]++;
            degree[p[1]]++;
        }
        for (int[] p : pairs) {
            if (degree[p[1]] == 1) alone[p[0]]++;  // viz: left
            if (degree[p[0]] == 1) alone[p[1]]++;
        }
        int best = 1;
        for (int v = 2; v <= n; v++)
            if (alone[v] > alone[best]) best = v;
        return new int[] {best, alone[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] pairs = new int[m][];
        for (int i = 0; i < m; i++) pairs[i] = new int[] {in.nextInt(), in.nextInt()};
        int[] answer = whoMoves(n, pairs);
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
