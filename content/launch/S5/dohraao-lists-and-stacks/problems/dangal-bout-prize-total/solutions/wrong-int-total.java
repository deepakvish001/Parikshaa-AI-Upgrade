import java.io.*;
import java.util.*;

public class Main {
    // Mistake: the total is an int. With 10^5 wrestlers of strength near 10^6 it passes 2^31 - 1 and wraps.
    static int minPrize(int[] s) {
        int[] stk = new int[s.length];
        int top = 0;
        int total = 0;
        for (int x : s) {
            while (top > 0 && stk[top - 1] <= x) {
                top--;
                total += top == 0 ? x : Math.min(stk[top - 1], x);
            }
            stk[top++] = x;
        }
        while (top > 1) {
            top--;
            total += stk[top - 1];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(minPrize(s));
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
