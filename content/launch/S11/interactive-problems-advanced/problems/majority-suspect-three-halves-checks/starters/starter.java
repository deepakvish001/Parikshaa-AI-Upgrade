import java.io.*;
import java.util.*;

public class Main {
    static int[] names;
    static long used = 0, limit = 0;

    static boolean same(int i, int j) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return names[i - 1] == names[j - 1];
    }

    static int findTip(int n) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        names = new int[n];
        for (int i = 0; i < n; i++) names[i] = in.nextInt();
        limit = 3L * n / 2;
        int tip = findTip(n);
        if (tip == -1) System.out.println(-1);
        else if (tip >= 1 && tip <= n) System.out.println(names[tip - 1]);
        else System.out.println("no such tip");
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
