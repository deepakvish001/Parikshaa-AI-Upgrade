import java.io.*;
import java.util.*;

public class Main {
    // t holds the visit days in order. Return how many cups are free.
    static int freeCups(int[] t, int k, int d) {
        int free = 0, opened = 0, stamps = 0;
        for (int day : t) {
            if (stamps > 0 && day - opened >= d) stamps = 0;
            if (stamps == k) {
                free++;
                stamps = 0;
            } else {
                if (stamps == 0) opened = day;
                stamps++;  // viz: cup
            }
        }
        return free;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), d = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(freeCups(t, k, d));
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
