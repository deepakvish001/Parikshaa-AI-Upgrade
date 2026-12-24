import java.io.*;
import java.util.*;

public class Main {
    // Return {found, looked}: found is 1 or 0, looked is the number of tags read.
    static int[] findToken(int n, int[] val, int[] left, int[] right, int x) {
        int node = 1, looked = 0;
        while (node != 0) {
            looked++;  // viz: read
            if (val[node] == x) return new int[] {1, looked};
            node = x < val[node] ? left[node] : right[node];
        }
        return new int[] {0, looked};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int x = in.nextInt();
        int[] answer = findToken(n, val, left, right, x);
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
