import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_ID = 1000000;

    // Count every badge, then return the one badge that was scanned an odd number of times.
    static int oddOneOut(int[] ids) {
        int[] cnt = new int[MAX_ID + 1];
        for (int k = 0; k < ids.length; k++) {
            int badge = ids[k];
            cnt[badge]++;
            int times = cnt[badge];  // viz: count
        }
        for (int badge = 1; badge <= MAX_ID; badge++) {
            if (cnt[badge] % 2 == 1) {
                return badge;  // viz: found
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] ids = new int[n];
        for (int k = 0; k < n; k++) ids[k] = in.nextInt();
        System.out.println(oddOneOut(ids));
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
