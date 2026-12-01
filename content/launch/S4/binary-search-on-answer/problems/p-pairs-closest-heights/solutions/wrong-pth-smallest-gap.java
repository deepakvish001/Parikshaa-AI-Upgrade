import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        Arrays.sort(h);
        // Mistake: "the p smallest neighbour gaps make the best p pairs", so it prints the p-th smallest gap.
        // 2 small gaps can share a satellite (like 27-30 and 30-33), and then they are not 2 pairs.
        int[] gap = new int[n - 1];
        for (int i = 0; i + 1 < n; i++) gap[i] = h[i + 1] - h[i];
        Arrays.sort(gap);
        System.out.println(gap[p - 1]);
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
