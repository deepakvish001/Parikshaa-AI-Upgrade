import java.io.*;
import java.util.*;

public class Main {
    static int bestSeason(int n, int[] comedy, int[] drama) {
        int off = 0, com = 0, dra = 0;
        for (int i = 0; i < n; i++) {
            int newOff = Math.max(off, Math.max(com, dra));
            int newCom = comedy[i] + Math.max(off, dra);
            int newDra = drama[i] + Math.max(off, com);
            off = newOff; com = newCom; dra = newDra;  // viz: night
        }
        return Math.max(off, Math.max(com, dra));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] comedy = new int[n];
        int[] drama = new int[n];
        for (int i = 0; i < n; i++) comedy[i] = in.nextInt();
        for (int i = 0; i < n; i++) drama[i] = in.nextInt();
        System.out.println(bestSeason(n, comedy, drama));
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
