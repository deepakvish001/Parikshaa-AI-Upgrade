import java.io.*;
import java.util.*;

public class Main {
    // Greedy: a team that is not stronger than its two neighbours (a local minimum) should join the
    // weaker of its two neighbours first, paying its strength times that neighbour's strength; after
    // that it never matters again. A stack of strengths that fall from bottom to top finds every
    // such team in one pass. The stack is an array with a top index.
    static long leastPrize(long[] a) {
        long[] st = new long[a.length];
        int top = 0;
        long total = 0;
        for (long x : a) {
            while (top > 0 && st[top - 1] <= x) {
                long mid = st[--top];
                total += mid * (top == 0 ? x : Math.min(st[top - 1], x));  // viz: pop
            }
            st[top++] = x;  // viz: push
        }
        while (top > 1) {
            long mid = st[--top];
            total += mid * st[top - 1];  // viz: final
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(leastPrize(a));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
