import java.io.*;
import java.util.*;

public class Main {
    // Order i is worth v[i], loses d[i] each minute and needs t[i] stove minutes; T minutes of stove.
    static long mostMoney(long[] v, long[] d, int[] t, int T) {
        int n = v.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Long.compare(t[a] * d[b], t[b] * d[a]));
        long low = -1000000000000000000L;
        long[] plain = new long[T + 1];
        long[] boxed = new long[T + 1];
        Arrays.fill(plain, low);
        Arrays.fill(boxed, low);
        plain[0] = 0;
        long top = 0;
        for (int i : order) {
            int need = t[i];
            for (int j = T; j >= 0; j--) {
                boxed[j] = Math.max(boxed[j], plain[j] + v[i]);
                if (j >= need) {
                    long gain = v[i] - d[i] * j;
                    boxed[j] = Math.max(boxed[j], boxed[j - need] + gain);
                    plain[j] = Math.max(plain[j], plain[j - need] + gain);
                }
            }
            for (int j = 0; j <= T; j++) top = Math.max(top, Math.max(plain[j], boxed[j]));  // viz: dish
        }
        return top;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int T = in.nextInt();
        long[] v = new long[n];
        long[] d = new long[n];
        int[] t = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = in.nextLong();
            d[i] = in.nextLong();
            t[i] = in.nextInt();
        }
        System.out.println(mostMoney(v, d, t, T));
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
