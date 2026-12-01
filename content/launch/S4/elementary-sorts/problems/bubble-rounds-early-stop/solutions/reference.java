import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        // Each pass moves a child with a taller child in front exactly 1 place forward. The passes with a swap are
        // max over i of t = (children before i who are strictly taller); 1 more pass finds no swap.
        int best = 0;
        for (int i = 0; i < n; i++) {
            int t = 0;
            for (int j = 0; j < i; j++)
                if (h[j] > h[i]) t++;
            if (t > best) {  // viz: kid
                best = t;  // viz: best
            }
        }
        int passes = n > 1 ? best + 1 : 0;  // viz: answer
        System.out.println(passes);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
