import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the totals in int. 3 plots of 10^9 already pass 2^31 - 1, the totals wrap
    // around, and 2 different totals can wrap to the same int and look equal.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pre = new int[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + in.nextInt();
        int answer = -1;
        for (int i = 1; i <= n; i++) {
            int left = pre[i - 1];
            int right = pre[n] - pre[i];
            if (left == right) {
                answer = i;
                break;
            }
        }
        System.out.println(answer);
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
