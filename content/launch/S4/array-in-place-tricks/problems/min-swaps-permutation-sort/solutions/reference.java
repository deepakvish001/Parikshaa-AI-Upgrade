import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];   // p[i]: token of the passenger at position i + 1
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        // A negative p[i] means "this passenger is already in a cycle we walked" (the sign is the mark).
        int cycles = 0;
        for (int i = 0; i < n; i++) {
            if (p[i] < 0) continue;
            int j = i;
            while (p[j] > 0) {
                int nxt = p[j] - 1;   // the 0-based position where this passenger belongs
                p[j] = -p[j];   // viz: walk
                j = nxt;
            }
            cycles++;   // viz: cycle
        }
        // Each cycle of length L needs L - 1 swaps, so the total is n - cycles.
        System.out.println(n - cycles);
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
