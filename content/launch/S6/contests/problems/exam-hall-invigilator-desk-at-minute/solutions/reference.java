import java.io.*;
import java.util.*;

public class Main {
    // Aisle i joins desks a[i] and b[i]. Return the possible desks in increasing order.
    static int[] possibleDesks(int n, int s, long t, int[] a, int[] b) {
        java.util.ArrayList<java.util.ArrayList<Integer>> near = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new java.util.ArrayList<>());
        for (int i = 0; i < a.length; i++) {
            near.get(a[i]).add(b[i]);
            near.get(b[i]).add(a[i]);
        }
        if (t > 0 && near.get(s).isEmpty()) return new int[0];
        int[][] best = new int[2][n + 1];
        java.util.Arrays.fill(best[0], -1);
        java.util.Arrays.fill(best[1], -1);
        best[0][s] = 0;
        int[] desk = new int[2 * n + 1];
        int[] parity = new int[2 * n + 1];
        desk[0] = s;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int v = desk[head], odd = parity[head];
            int steps = best[odd][v] + 1;
            for (int u : near.get(v))
                if (best[1 - odd][u] < 0) {
                    best[1 - odd][u] = steps;
                    desk[size] = u;
                    parity[size++] = 1 - odd;  // viz: reach
                }
        }
        int[] wanted = best[(int) (t % 2)];  // viz: pick
        int count = 0;
        int[] found = new int[n];
        for (int v = 1; v <= n; v++)
            if (wanted[v] >= 0 && wanted[v] <= t) found[count++] = v;
        return java.util.Arrays.copyOf(found, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int s = in.nextInt();
        long t = in.nextLong();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] desks = possibleDesks(n, s, t, a, b);
        System.out.println(desks.length);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < desks.length; i++) out.append(i > 0 ? " " : "").append(desks[i]);
        if (desks.length > 0) System.out.println(out);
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
