import java.io.*;
import java.util.*;

// Correct answers, but too slow: for every vote it counts that candidate's votes over the whole
// list again. With n = 2 * 10^5 and no majority that is 4 * 10^10 comparisons.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        for (int i = 0; i < n; i++) {
            int c = 0;
            for (int j = 0; j < n; j++)
                if (v[j] == v[i]) c++;
            if (2L * c > n) {
                System.out.println(v[i]);
                return;
            }
        }
        System.out.println(-1);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
