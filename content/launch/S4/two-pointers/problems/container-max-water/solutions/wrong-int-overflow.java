import java.io.*;
import java.util.*;

public class Main {
    // Bug: computes the area as int * int. (r - l) * min(...) passes 2^31 - 1 when the poles are
    // tall and far apart, wraps around, and the best area comes out wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int l = 0, r = n - 1;
        int best = 0;
        while (l < r) {
            int area = (r - l) * Math.min(h[l], h[r]);
            best = Math.max(best, area);
            if (h[l] < h[r]) l++;
            else r--;
        }
        System.out.println(best);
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
