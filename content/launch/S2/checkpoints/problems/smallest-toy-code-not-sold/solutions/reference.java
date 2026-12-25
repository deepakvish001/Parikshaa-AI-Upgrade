import java.io.*;
import java.util.*;

public class Main {
    static int firstUnsold(int n, int k, int[] sale) {
        int[] sold = new int[k + 1];
        for (int i = 0; i < n; i++) {
            sold[sale[i]] = 1;  // viz: mark
        }
        for (int code = 1; code <= k; code++) {
            if (sold[code] == 0) return code;  // viz: check
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] sale = new int[n];
        for (int i = 0; i < n; i++) sale[i] = in.nextInt();
        System.out.println(firstUnsold(n, k, sale));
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
