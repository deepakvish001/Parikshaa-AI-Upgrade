import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses h[i + k] - h[i], a window of k + 1 students. The difference is too large, and when
    // k = n there is no such window at all, so it prints the starting value.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        Arrays.sort(h);
        int best = Integer.MAX_VALUE;
        for (int i = 0; i + k < n; i++) best = Math.min(best, h[i + k] - h[i]);
        System.out.println(best);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
