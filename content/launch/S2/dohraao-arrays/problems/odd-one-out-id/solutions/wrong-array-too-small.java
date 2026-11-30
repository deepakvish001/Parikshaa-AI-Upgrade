import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the count array has 1000000 boxes, numbered 0 to 999999. Badge 1000000 has no box, so
    // cnt[1000000]++ throws ArrayIndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[1000000];
        for (int k = 0; k < n; k++) cnt[in.nextInt()]++;
        for (int badge = 1; badge < 1000000; badge++) {
            if (cnt[badge] % 2 == 1) {
                System.out.println(badge);
                return;
            }
        }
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
