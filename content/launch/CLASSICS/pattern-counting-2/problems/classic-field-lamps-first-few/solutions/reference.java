import java.io.*;
import java.util.*;

public class Main {
    // Return the number of neat moments.
    static int countMoments(int n, int[] order) {
        int largest = 0, neat = 0;
        for (int step = 1; step <= n; step++) {
            largest = Math.max(largest, order[step - 1]);  // viz: light
            if (largest == step) neat++;
        }
        return neat;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = in.nextInt();
        System.out.println(countMoments(n, order));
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
