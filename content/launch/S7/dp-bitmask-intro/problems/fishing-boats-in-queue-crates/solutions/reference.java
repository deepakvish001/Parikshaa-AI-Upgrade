import java.io.*;
import java.util.*;

public class Main {
    static int lastBoat(int[] weight, int[] cap) {
        int n = weight.length, k = cap.length;
        int[][] later = new int[n][k + 1];
        for (int i = 0; i < n; i++) {
            later[i][k] = k;
            for (int b = k - 1; b >= 0; b--) later[i][b] = cap[b] >= weight[i] ? b : later[i][b + 1];
        }
        int[] boatOf = new int[1 << n];
        int[] load = new int[1 << n];
        Arrays.fill(boatOf, k);
        boatOf[0] = 0;
        for (int mask = 0; mask + 1 < (1 << n); mask++) {
            int boat = boatOf[mask], used = load[mask];
            if (boat == k) continue;
            for (int i = 0; i < n; i++) {
                if ((mask >> i & 1) != 0) continue;
                int b, u;
                if (weight[i] <= cap[boat] - used) {
                    b = boat; u = used + weight[i];  // viz: load
                } else {
                    b = later[i][boat + 1]; u = weight[i];  // viz: next
                }
                int m = mask | 1 << i;
                if (b < boatOf[m] || (b == boatOf[m] && u < load[m])) {
                    boatOf[m] = b;
                    load[m] = u;
                }
            }
        }
        return boatOf[(1 << n) - 1] < k ? boatOf[(1 << n) - 1] + 1 : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] weight = new int[n];
        int[] cap = new int[k];
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        for (int i = 0; i < k; i++) cap[i] = in.nextInt();
        System.out.println(lastBoat(weight, cap));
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
