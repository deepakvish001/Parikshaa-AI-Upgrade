import java.io.*;
import java.util.*;

public class Main {
    static int seeStage(int n, int p, int s, int[] h) {
        int tallest = 0, seen = 0;
        for (int i = 0; i < n; i++) {
            int height = h[i] + (i >= n - p ? s : 0);  // viz: look
            if (height > tallest) {
                seen++;
                tallest = height;
            }
        }
        return seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int p = in.nextInt();
        int s = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(seeStage(n, p, s, h));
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
