import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] and star[i] belong to enclosure i (index 0 is unused). Return the total stars.
    static long rideStars(int start, long k, int[] nxt, int[] star) {
        int[] when = new int[nxt.length];
        Arrays.fill(when, -1);
        long[] before = new long[nxt.length];
        int at = start, done = 0;
        while (at != 0 && when[at] < 0 && done < k) {
            when[at] = done;  // viz: visit
            before[done + 1] = before[done] + star[at];
            done++;
            at = nxt[at];
        }
        if (at == 0 || done == k) return before[done];
        int first = when[at], size = done - first;
        long loops = (k - first) / size;
        int rest = (int) ((k - first) % size);
        return before[first] + loops * (before[done] - before[first]) + before[first + rest] - before[first];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), start = in.nextInt();
        long k = in.nextLong();
        int[] nxt = new int[n + 1], star = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        for (int i = 1; i <= n; i++) star[i] = in.nextInt();
        System.out.println(rideStars(start, k, nxt, star));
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
