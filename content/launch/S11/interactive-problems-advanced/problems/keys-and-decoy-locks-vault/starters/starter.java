import java.io.*;
import java.util.*;

public class Main {
    static int[] keySize, lockSize;
    static long used = 0, limit = 0;

    static int ask(int i, int j) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return Integer.compare(keySize[i - 1], lockSize[j - 1]);
    }

    static int[] matchKeys(int n, int m) {
        // TODO: your code here
        return new int[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        keySize = new int[n];
        lockSize = new int[m];
        for (int i = 0; i < n; i++) keySize[i] = in.nextInt();
        for (int j = 0; j < m; j++) lockSize[j] = in.nextInt();
        limit = 3L * (n + m) * (32 - Integer.numberOfLeadingZeros(n));
        int[] answer = matchKeys(n, m);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 == n ? "" : " ");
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
