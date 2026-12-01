import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] h = new long[n], s = new long[m];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        for (int j = 0; j < m; j++) s[j] = in.nextLong();
        Arrays.sort(h);   // hunger levels, least hungry first
        Arrays.sort(s);   // laddoo sizes, smallest first
        int fed = 0;    // children h[0..fed-1] have eaten; h[fed] is the least hungry child still waiting
        int left = 0;   // laddoos too small for every child still waiting
        for (int j = 0; j < m; j++) {
            if (fed < n && s[j] >= h[fed]) {
                fed++;   // viz: give
            } else {
                left++;   // viz: skip
            }
        }
        System.out.println(fed);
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
