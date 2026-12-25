import java.io.*;
import java.util.*;

public class Main {
    // visit i is from minute s[i] to e[i]. Return the smallest k.
    static int smallestWait(int n, int m, int[] s, int[] e) {
        int[][] visits = new int[n][];
        for (int i = 0; i < n; i++) visits[i] = new int[] {s[i], e[i]};
        Arrays.sort(visits, (x, y) -> Integer.compare(x[0], y[0]));
        int[] gaps = new int[n];
        int count = 0;
        int end = visits[0][1];
        for (int i = 1; i < n; i++) {
            if (visits[i][0] > end) gaps[count++] = visits[i][0] - end;
            end = Math.max(end, visits[i][1]);  // viz: visit
        }
        Arrays.sort(gaps, 0, count);
        return count >= m ? gaps[count - m] : 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] s = new int[n];
        int[] e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        System.out.println(smallestWait(n, m, s, e));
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
