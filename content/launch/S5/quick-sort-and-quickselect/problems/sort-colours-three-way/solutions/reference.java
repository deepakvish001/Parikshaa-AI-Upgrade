import java.io.*;
import java.util.*;

public class Main {
    // One pass of the Dutch national flag partition on s, in place.
    // Invariant while mid <= hi: s[0..lo-1] are R, s[lo..mid-1] are W, s[mid..hi] are not seen yet,
    // s[hi+1..n-1] are B. A swap of a position with itself is skipped and not counted.
    static int flagSort(char[] s) {
        int lo = 0, mid = 0, hi = s.length - 1;
        int swaps = 0;
        while (mid <= hi) {
            if (s[mid] == 'R') {
                if (lo != mid) {
                    char t = s[lo]; s[lo] = s[mid]; s[mid] = t;
                    swaps++;
                }
                lo++;
                mid++;  // viz: red
            } else if (s[mid] == 'W') {
                mid++;  // viz: white
            } else {
                if (mid != hi) {
                    char t = s[mid]; s[mid] = s[hi]; s[hi] = t;
                    swaps++;
                }
                hi--;  // viz: blue
                // mid does not move: the letter that came from hi has not been seen yet.
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] s = in.next().toCharArray();
        int swaps = flagSort(s);
        StringBuilder out = new StringBuilder();
        out.append(s).append('\n').append(swaps).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
