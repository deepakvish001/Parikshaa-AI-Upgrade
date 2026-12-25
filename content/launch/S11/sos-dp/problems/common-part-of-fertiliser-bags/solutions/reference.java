import java.io.*;
import java.util.*;

public class Main {
    static int countBases(int m, int[] a) {
        int size = 1 << m;
        int[] common = new int[size];
        Arrays.fill(common, -1);
        for (int x : a) common[x] = x;
        for (int b = 0; b < m; b++)
            for (int v = 0; v < size; v++)
                if ((v >> b & 1) == 0) common[v] &= common[v | (1 << b)];  // viz: merge
        int total = 0;
        for (int v = 0; v < size; v++) if (common[v] == v) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countBases(m, a));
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
