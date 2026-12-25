import java.io.*;
import java.util.*;

public class Main {
    // pos[i], dir.charAt(i) describe porter i + 1. Return {porter, second} for each k in ks.
    static long[][] leaveOrder(int L, int[] pos, String dir, int[] ks) {
        int n = pos.length;
        long[] times = new long[n];
        for (int i = 0; i < n; i++) {
            times[i] = dir.charAt(i) == 'E' ? (long) L - pos[i] : (long) L + pos[i];  // viz: ghost
        }
        Arrays.sort(times);
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) pos[i] * 100000 + i + 1;
        Arrays.sort(order);
        long[][] answer = new long[ks.length][2];
        for (int j = 0; j < ks.length; j++) {
            answer[j] = new long[] {order[n - ks[j]] % 100000, times[ks[j] - 1]};  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), q = in.nextInt();
        int[] pos = new int[n];
        for (int i = 0; i < n; i++) pos[i] = in.nextInt();
        String dir = in.next();
        int[] ks = new int[q];
        for (int i = 0; i < q; i++) ks[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] row : leaveOrder(L, pos, dir, ks)) out.append(row[0]).append(' ').append(row[1]).append('\n');
        System.out.print(out);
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
