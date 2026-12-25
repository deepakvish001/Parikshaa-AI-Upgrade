import java.io.*;
import java.util.*;

public class Main {
    // Meera walks from position 0, Kabir from position L. Return the smallest total walk.
    static long fewestSteps(int n, int L, int[] p) {
        int[] marks = new int[n + 2];
        for (int i = 0; i < n; i++) marks[i] = p[i];
        marks[n + 1] = L;
        Arrays.sort(marks);
        int widest = 0;
        for (int i = 1; i < n + 2; i++) {
            int gap = marks[i] - marks[i - 1];
            widest = Math.max(widest, gap);  // viz: gap
        }
        return 2L * (L - widest);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(fewestSteps(n, L, p));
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
