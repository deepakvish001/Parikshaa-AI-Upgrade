import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();   // colour -> bangles of it in c[l..r]
        int l = 0;
        long total = 0;   // neat blocks counted so far, up to about 2 * 10^10
        for (int r = 0; r < n; r++) {
            int x = c[r];
            cnt.merge(x, 1, Integer::sum);
            while (cnt.get(x) > k) {   // only the new colour can be over k: drop bangles from the left
                cnt.merge(c[l], -1, Integer::sum);
                l++;   // viz: shrink
            }
            total += r - l + 1;   // viz: count
        }
        System.out.println(total);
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
