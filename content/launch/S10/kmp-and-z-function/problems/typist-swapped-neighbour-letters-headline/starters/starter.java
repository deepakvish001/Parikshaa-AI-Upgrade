import java.io.*;
import java.util.*;

public class Main {
    static int[] zArray(char[] s) {
        int n = s.length;
        int[] z = new int[n];
        for (int i = 1, left = 0, right = 0; i < n; i++) {
            int k = i < right ? Math.min(right - i, z[i - left]) : 0;
            while (i + k < n && s[k] == s[i + k]) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        return z;
    }

    // Return {number of windows carrying p, 1-based start of the first; 0 if none}.
    static int[] findHeadline(String p, String t) {
        // TODO: your code here
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
