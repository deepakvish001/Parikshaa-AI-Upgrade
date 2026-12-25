import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs i < j with score[i] - score[j] == k.
    static long countDrops(int n, int k, int[] score) {
        HashMap<Long, Integer> seen = new HashMap<>();
        long total = 0;
        for (int j = 0; j < n; j++) {
            total += seen.getOrDefault((long) score[j] + k, 0);  // viz: match
            seen.merge((long) score[j], 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        System.out.println(countDrops(n, k, score));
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
