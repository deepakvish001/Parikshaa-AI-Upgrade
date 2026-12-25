import java.io.*;
import java.util.*;

public class Main {
    // count[i] blankets of colour i. Return the smallest safe number of blankets, or -1.
    static long fewestPicks(int[] count, int k, int m) {
        long worst = 0;
        int[] extra = new int[count.length];
        int ready = 0;
        for (int i = 0; i < count.length; i++) {
            worst += Math.min(count[i], k - 1);  // viz: colour
            extra[i] = count[i] - Math.min(count[i], k - 1);
            if (count[i] >= k) ready++;
        }
        if (ready < m) return -1;
        Arrays.sort(extra);
        for (int i = 0; i < m - 1; i++) worst += extra[extra.length - 1 - i];
        return worst + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[] count = new int[c];
        for (int i = 0; i < c; i++) count[i] = in.nextInt();
        System.out.println(fewestPicks(count, k, m));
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
