import java.io.*;
import java.util.*;

public class Main {
    static int bestFood(int cap, int[] w, int[] p, int[] c, int[] q) {
        int[] best = new int[cap + 1];
        int[] at = new int[cap + 1];
        int[] key = new int[cap + 1];
        for (int i = 0; i < w.length; i++) {
            int step = w[i], value = p[i], stock = c[i], pouch = q[i];
            int room = cap - pouch;
            int[] fresh = best.clone();
            for (int r = 0; r < step && r <= room; r++) {
                int head = 0, tail = 0, j = 0;
                for (int y = r; y <= room; y += step, j++) {
                    while (head < tail && at[head] < j - stock) head++;
                    if (head < tail) fresh[y + pouch] = Math.max(fresh[y + pouch], key[head] + j * value);
                    int now = best[y] - j * value;
                    while (tail > head && key[tail - 1] <= now) tail--;
                    at[tail] = j;
                    key[tail++] = now;  // viz: cell
                }
            }
            best = fresh;
        }
        return best[cap];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int cap = in.nextInt();
        int[] w = new int[n];
        int[] p = new int[n];
        int[] c = new int[n];
        int[] q = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            p[i] = in.nextInt();
            c[i] = in.nextInt();
            q[i] = in.nextInt();
        }
        System.out.println(bestFood(cap, w, p, c, q));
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
