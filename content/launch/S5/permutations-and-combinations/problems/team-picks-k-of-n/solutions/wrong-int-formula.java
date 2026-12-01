import java.io.*;
import java.util.*;

public class Main {
    static void pickTeams(int n, int k, int start, int[] cur, int size, StringBuilder lines) {
        if (size == k) {
            for (int i = 0; i < k; i++) {
                if (i > 0) lines.append(' ');
                lines.append(cur[i]);
            }
            lines.append('\n');
            return;
        }
        int need = k - size;
        for (int p = start; p <= n - need + 1; p++) {
            cur[size] = p;
            pickTeams(n, k, p + 1, cur, size + 1, lines);
        }
    }

    static int factorial(int m) {
        int f = 1;
        for (int i = 2; i <= m; i++) f *= i;
        return f;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        StringBuilder lines = new StringBuilder();
        pickTeams(n, k, 1, new int[k], 0, lines);
        // Wrong: the count from the formula n! / (k! (n - k)!) in int. 13! is already
        // 6227020800, more than 2^31 - 1, so from n = 13 on the factorials overflow and the count is garbage.
        int count = factorial(n) / (factorial(k) * factorial(n - k));
        lines.append(count).append('\n');
        System.out.print(lines);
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
