import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 100;   // values are 1..100

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[MAXV + 1];
        for (int i = 0; i < n; i++) cnt[in.nextInt()]++;
        // Most common value; on a tie the smallest value wins (we scan from small to big with strict >).
        int best = 1;
        for (int v = 2; v <= MAXV; v++)
            if (cnt[v] > cnt[best]) best = v;
        System.out.println(best + " appears " + cnt[best] + " times");
        // Any value seen more than once?
        int dup = -1;
        for (int v = 1; v <= MAXV; v++)
            if (cnt[v] >= 2) { dup = v; break; }
        System.out.println("first repeated value " + dup);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
