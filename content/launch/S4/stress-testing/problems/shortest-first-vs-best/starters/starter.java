import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] slots = new long[n][];
        for (int i = 0; i < n; i++) slots[i] = new long[] {in.nextLong(), in.nextLong()};
        int g = 0;      // TODO: how many slots Raju's shortest-first rule books
        int best = 0;   // TODO: the most slots any plan can book
        System.out.print(g + " " + best + "\n" + (g == best ? "YES" : "NO") + "\n");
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
