import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>(2 * n + 1);   // code -> how many badges so far
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            int need = a[i] ^ x;   // the only code that pairs with a[i]
            pairs += cnt.getOrDefault(need, 0);   // viz: look
            cnt.merge(a[i], 1, Integer::sum);
        }
        System.out.println(pairs);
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
