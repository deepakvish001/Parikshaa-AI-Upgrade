import java.io.*;
import java.util.*;

public class Main {
    // m[i] is {a, d, g} of machine i + 1. Return {second, machine}.
    static long[] kthStamp(int k, int[][] m) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        for (int i = 0; i < m.length; i++) heap.add(new long[] {m[i][0], i + 1, m[i][1]});
        long time = 0, who = 0;
        for (int step = 0; step < k; step++) {
            long[] top = heap.poll();
            time = top[0];
            who = top[1];
            heap.add(new long[] {time + top[2], who, top[2] + m[(int) who - 1][2]});  // viz: stamp
        }
        return new long[] {time, who};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[][] m = new int[n][3];
        for (int i = 0; i < n; i++) for (int j = 0; j < 3; j++) m[i][j] = in.nextInt();
        long[] answer = kthStamp(k, m);
        System.out.println(answer[0] + " " + answer[1]);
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
