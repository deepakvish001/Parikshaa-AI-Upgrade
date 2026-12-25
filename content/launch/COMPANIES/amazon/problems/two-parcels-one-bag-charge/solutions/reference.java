import java.io.*;
import java.util.*;

public class Main {
    static long minBagCharge(int[] w, int limit) {
        Arrays.sort(w);
        int[] alone = new int[w.length];
        int top = 0;
        long charge = 0;
        for (int i = w.length - 1; i >= 0; i--) {
            int x = w[i];
            if (top > 0 && alone[top - 1] + x <= limit) { // viz: see
                top--;
            } else {
                alone[top++] = x;
                charge += x;
            }
        }
        return charge;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(minBagCharge(w, limit));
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
