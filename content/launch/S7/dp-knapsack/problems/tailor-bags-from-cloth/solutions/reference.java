import java.io.*;
import java.util.*;

public class Main {
    static int bestEarning(int n, int L, int[] need, int[] pay) {
        int[] best = new int[L + 1];
        for (int i = 0; i < n; i++) {
            for (int x = need[i]; x <= L; x++) {
                if (best[x - need[i]] + pay[i] > best[x]) best[x] = best[x - need[i]] + pay[i];
            }
            int top = best[L];  // viz: design
        }
        return best[L];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] need = new int[n], pay = new int[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextInt();
            pay[i] = in.nextInt();
        }
        System.out.println(bestEarning(n, L, need, pay));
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
