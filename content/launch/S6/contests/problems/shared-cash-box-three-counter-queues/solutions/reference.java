import java.io.*;
import java.util.*;

public class Main {
    // queues[i][j] = {c, r} of the j-th order of counter i. Return the smallest starting amount.
    static long minCash(int[][][] queues) {
        List<long[]> blocks = new ArrayList<>();
        for (int[][] orders : queues) {
            List<long[]> stack = new ArrayList<>();
            for (int[] order : orders) {
                long need = order[0], net = (long) order[1] - order[0];
                while (!stack.isEmpty() && before(new long[] {need, net}, stack.get(stack.size() - 1)) < 0) {
                    long[] first = stack.remove(stack.size() - 1);
                    need = Math.max(first[0], need - first[1]);  // viz: glue
                    net += first[1];
                }
                stack.add(new long[] {need, net});
            }
            blocks.addAll(stack);
        }
        blocks.sort(Main::before);
        long start = 0, change = 0;
        for (long[] block : blocks) {
            start = Math.max(start, block[0] - change);  // viz: take
            change += block[1];
        }
        return start;
    }

    static int before(long[] a, long[] b) {
        boolean gainA = a[1] >= 0, gainB = b[1] >= 0;
        if (gainA != gainB) return gainA ? -1 : 1;
        if (gainA) return Long.compare(a[0], b[0]);
        return Long.compare(b[0] + b[1], a[0] + a[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[][][] queues = new int[k][][];
        for (int i = 0; i < k; i++) {
            int t = in.nextInt();
            queues[i] = new int[t][2];
            for (int j = 0; j < t; j++) {
                queues[i][j][0] = in.nextInt();
                queues[i][j][1] = in.nextInt();
            }
        }
        System.out.println(minCash(queues));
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
