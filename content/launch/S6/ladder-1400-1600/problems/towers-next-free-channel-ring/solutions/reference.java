import java.io.*;
import java.util.*;

public class Main {
    // Returns the channel given to each tower.
    static int[] giveChannels(int n, int[] wishes) {
        int[] look = new int[n + 1];
        for (int i = 0; i <= n; i++) look[i] = i;
        int[] given = new int[wishes.length];
        for (int i = 0; i < wishes.length; i++) {
            int c = wishes[i];
            while (look[c] != c) {
                look[c] = look[look[c]];
                c = look[c];
            }
            given[i] = c;  // viz: take
            look[c] = c % n + 1;
        }
        return given;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] wishes = new int[q];
        for (int i = 0; i < q; i++) wishes[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c : giveChannels(n, wishes)) out.append(c).append(' ');
        System.out.println(out.toString().trim());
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
