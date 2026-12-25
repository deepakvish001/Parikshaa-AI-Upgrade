import java.io.*;
import java.util.*;

public class Main {
    // money[i] belongs to shop i+1. Return n counts.
    static int[] stopsFromEach(int n, long[] money) {
        long[] total = new long[2 * n + 1];
        for (int i = 0; i < 2 * n; i++) total[i + 1] = total[i] + money[i % n];
        int[] answer = new int[n];
        int[] st = new int[2 * n + 1];
        int top = 0;
        for (int i = 2 * n; i >= 0; i--) {
            while (top > 0 && total[st[top - 1]] >= total[i]) top--;
            if (i < n) {
                answer[i] = top > 0 ? Math.min(n, st[top - 1] - i - 1) : n;  // viz: start
            }
            st[top++] = i;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] money = new long[n];
        for (int i = 0; i < n; i++) money[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int x : stopsFromEach(n, money)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
