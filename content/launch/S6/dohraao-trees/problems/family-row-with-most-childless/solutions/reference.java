import java.io.*;
import java.util.*;

public class Main {
    static int[] busiestRow(int n, int[] parent) {
        int[] row = new int[n + 1];
        int[] tally = new int[n];
        boolean[] hasChild = new boolean[n + 1];
        for (int i = 2; i <= n; i++) {
            row[i] = row[parent[i]] + 1;
            hasChild[parent[i]] = true;
        }
        for (int i = 1; i <= n; i++) {
            if (!hasChild[i]) tally[row[i]]++;  // viz: leaf
        }
        int best = 0;
        for (int r = 1; r < n; r++) {
            if (tally[r] >= tally[best]) best = r;
        }
        return new int[] {best, tally[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] answer = busiestRow(n, parent);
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
