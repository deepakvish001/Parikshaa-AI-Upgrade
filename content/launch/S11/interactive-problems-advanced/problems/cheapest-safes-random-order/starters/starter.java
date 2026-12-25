import java.io.*;
import java.util.*;

public class Main {
    static int[] strength;
    static long used = 0, limit = 0;

    static boolean ask(int i, int c) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return c >= strength[i - 1];
    }

    static int[] cheapestSafes(int m, int k) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        strength = new int[m];
        for (int i = 0; i < m; i++) strength[i] = in.nextInt();
        limit = m + 40000L;
        int[] answer = cheapestSafes(m, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < answer.length; i++) out.append(answer[i]).append(i + 1 == answer.length ? "" : " ");
        System.out.println(out);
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
