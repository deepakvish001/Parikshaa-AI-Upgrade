import java.io.*;
import java.util.*;

public class Main {
    static int mostPots(int[] h) {
        int n = h.length, best = 0;
        int[] clean = new int[n], used = new int[n];
        for (int i = 0; i < n; i++) {
            clean[i] = 1;
            used[i] = 1;
            for (int j = 0; j < i; j++) {
                if (h[j] < h[i]) {
                    clean[i] = Math.max(clean[i], clean[j] + 1);
                    used[i] = Math.max(used[i], used[j] + 1);
                } else {
                    used[i] = Math.max(used[i], clean[j] + 1);
                }
            }
            best = Math.max(best, Math.max(clean[i], used[i]));  // viz: pot
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(mostPots(h));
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
