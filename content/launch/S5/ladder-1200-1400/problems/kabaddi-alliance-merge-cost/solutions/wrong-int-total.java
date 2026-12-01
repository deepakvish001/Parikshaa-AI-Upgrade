import java.io.*;
import java.util.*;

// Bug: the right stack, but strengths and the total are ints. One match between teams of strength
// near 10^6 already costs about 10^12, far above 2147483647.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] st = new int[n];
        int top = 0;
        int total = 0;
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            while (top > 0 && st[top - 1] <= x) {
                int mid = st[--top];
                total += mid * (top == 0 ? x : Math.min(st[top - 1], x));
            }
            st[top++] = x;
        }
        while (top > 1) {
            int mid = st[--top];
            total += mid * st[top - 1];
        }
        System.out.println(total);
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
