import java.io.*;
import java.util.*;

public class Main {
    // Return {vaults, ways}, or null if it is impossible.
    static int[] fewestVaults(int n, int K, int G, int[] c, int[] h, String[] reads) {
        int full = 1 << K;
        int[] masks = new int[n], use = new int[full];  // use[X]: hands that find work if only X counts and never runs empty
        for (int i = 0; i < n; i++) {
            for (int b = 0; b < K; b++) masks[i] |= (reads[i].charAt(b) - '0') << b;
        }
        for (int j = 1; j <= 3; j++) {
            // met[t][A]: explorers with at least j hands and t matches so far; they need j matches
            int[][] met = new int[j][full];
            int crew = 0;
            for (int i = 0; i < n; i++) {
                if (h[i] < j) continue;
                met[0][masks[i]]++;
                crew++;
            }
            for (int b = 0; b < K; b++) {
                for (int X = 0; X < full; X++) {
                    if ((X >> b & 1) == 1) continue;
                    int Y = X | 1 << b;
                    for (int t = j - 1; t >= 0; t--) {
                        int cannot = met[t][X], can = met[t][Y];
                        met[t][X] = cannot + can;
                        met[t][Y] = cannot + (t > 0 ? met[t - 1][Y] : 0);
                    }
                }
            }
            for (int X = 0; X < full; X++) {
                use[X] += crew;
                for (int t = 0; t < j; t++) use[X] -= met[t][X];
            }
        }
        int[] stock = new int[full], best = new int[full], ways = new int[K + 1];
        for (int X = 0; X < full; X++) {
            for (int b = 0; b < K; b++) stock[X] += (X >> b & 1) * c[b];
            best[X] = use[X] - stock[X];
        }
        for (int b = 0; b < K; b++) {
            for (int U = 0; U < full; U++) {
                if ((U >> b & 1) == 1) best[U] = Math.min(best[U], best[U ^ 1 << b]);
            }
        }
        for (int U = 0; U < full; U++) {
            int total = best[U] + stock[U];
            if (total >= G) ways[Integer.bitCount(U)]++;  // viz: opened
        }
        for (int size = 0; size <= K; size++) {
            if (ways[size] > 0) return new int[] {size, ways[size]};
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), G = in.nextInt();
        int[] c = new int[K], h = new int[n];
        String[] reads = new String[n];
        for (int b = 0; b < K; b++) c[b] = in.nextInt();
        for (int i = 0; i < n; i++) {
            h[i] = in.nextInt();
            reads[i] = in.next();
        }
        int[] answer = fewestVaults(n, K, G, c, h, reads);
        System.out.println(answer == null ? "-1" : answer[0] + " " + answer[1]);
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
