import java.io.*;
import java.util.*;

public class Main {
    static int[] seatBenches(int k, int[] branch) {
        int n = branch.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) branch[i] * 1000000 + i;
        Arrays.sort(order);
        int biggest = 0, run = 0;
        for (int p = 0; p < n; p++) {
            run = (p > 0 && order[p] / 1000000 == order[p - 1] / 1000000) ? run + 1 : 1;
            biggest = Math.max(biggest, run);
        }
        int b = Math.max(biggest, (n + k - 1) / k);
        int[] bench = new int[n];
        for (int p = 0; p < n; p++) {
            bench[(int) (order[p] % 1000000)] = p % b + 1;  // viz: deal
        }
        return bench;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] branch = new int[n];
        for (int i = 0; i < n; i++) branch[i] = in.nextInt();
        int[] bench = seatBenches(k, branch);
        int b = 0;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            b = Math.max(b, bench[i]);
            sb.append(bench[i]).append(i + 1 < n ? " " : "\n");
        }
        System.out.println(b);
        System.out.print(sb);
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
