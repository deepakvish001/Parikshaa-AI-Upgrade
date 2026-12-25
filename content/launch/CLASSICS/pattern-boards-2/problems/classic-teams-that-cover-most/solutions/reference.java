import java.io.*;
import java.util.*;

public class Main {
    // Return {largest OR, number of non-empty squads that reach it}.
    static int[] maxOrCount(int n, int[] a) {
        int[] ways = new int[1 << 17];
        ways[0] = 1;
        int top = 0;
        for (int x : a) {
            top |= x;
            for (int v = (1 << 17) - 1; v >= 0; v--)
                if (ways[v] != 0) ways[v | x] += ways[v];  // viz: add
        }
        return new int[] {top, ways[top] - (top == 0 ? 1 : 0)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = maxOrCount(n, a);
        System.out.println(answer[0] + " " + answer[1]);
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
