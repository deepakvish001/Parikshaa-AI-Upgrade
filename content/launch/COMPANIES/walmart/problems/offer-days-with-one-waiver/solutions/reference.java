import java.io.*;
import java.util.*;

public class Main {
    static long bestOffers(int n, int k, int[] gain, int[] rest) {
        long[] used = new long[n + 1];
        long[] freeRow = new long[n + 1];
        for (int round = 0; round < k; round++) {
            long[] newUsed = new long[n + 1];
            long[] newFree = new long[n + 1];
            for (int i = n - 1; i >= 0; i--) {
                int later = Math.min(n, i + rest[i] + 1);
                long a = gain[i] + used[later];
                long b = gain[i] + Math.max(freeRow[later], used[i + 1]);
                newUsed[i] = Math.max(a, newUsed[i + 1]);
                newFree[i] = Math.max(b, newFree[i + 1]);  // viz: day
            }
            used = newUsed;
            freeRow = newFree;
        }
        return freeRow[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] gain = new int[n];
        int[] rest = new int[n];
        for (int i = 0; i < n; i++) gain[i] = in.nextInt();
        for (int i = 0; i < n; i++) rest[i] = in.nextInt();
        System.out.println(bestOffers(n, k, gain, rest));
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
