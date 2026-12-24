import java.io.*;
import java.util.*;

public class Main {
    static int bestPay(int[] t, int[] d, int[] p) {
        int n = t.length;
        Integer[] order = new Integer[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            order[i] = i;
            top = Math.max(top, d[i]);
        }
        Arrays.sort(order, (a, b) -> d[a] - d[b]);
        int[] own = new int[top + 1];
        int[] lent = new int[top + 1];
        for (int i : order) {
            int need = t[i], due = d[i], pay = p[i];  // viz: order
            for (int x = due; x >= need; x--) lent[x] = Math.max(lent[x], lent[x - need] + pay);
            if (need <= due)
                for (int x = 0; x <= top; x++) lent[x] = Math.max(lent[x], own[x] + pay);
            for (int x = due; x >= need; x--) own[x] = Math.max(own[x], own[x - need] + pay);
        }
        int best = 0;
        for (int x = 0; x <= top; x++) best = Math.max(best, Math.max(own[x], lent[x]));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        int[] d = new int[n];
        int[] p = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        System.out.println(bestPay(t, d, p));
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
