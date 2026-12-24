import java.io.*;
import java.util.*;

public class Main {
    static long bestEarning(int n, int diesel, int[] catches) {
        long harbour = 0, sea = -1000000000000L;
        for (int i = 0; i < n; i++) {
            long newHarbour = Math.max(harbour, sea);
            long newSea = Math.max(sea, harbour - diesel) + catches[i];
            harbour = newHarbour; sea = newSea;  // viz: day
        }
        return Math.max(harbour, sea);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int diesel = in.nextInt();
        int[] catches = new int[n];
        for (int i = 0; i < n; i++) catches[i] = in.nextInt();
        System.out.println(bestEarning(n, diesel, catches));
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
