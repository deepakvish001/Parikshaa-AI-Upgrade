import java.io.*;
import java.util.*;

public class Main {
    // chutes[i] lists priorities from front to back. Fill order with chute numbers; return the last minute.
    static long loadingOrder(int[][] chutes, int c, int[] order) {
        PriorityQueue<int[]> ready = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : a[1] - b[1]);
        for (int i = 0; i < chutes.length; i++)
            if (chutes[i].length > 0) ready.add(new int[] {chutes[i][0], i});
        ArrayDeque<long[]> resting = new ArrayDeque<>();
        int[] taken = new int[chutes.length];
        long minute = 0;
        int count = 0;
        while (!ready.isEmpty() || !resting.isEmpty()) {
            minute++;
            if (ready.isEmpty() && resting.peek()[0] > minute) minute = resting.peek()[0];
            while (!resting.isEmpty() && resting.peek()[0] <= minute) {
                int j = (int) resting.poll()[1];
                ready.add(new int[] {chutes[j][taken[j]], j});
            }
            int i = ready.poll()[1];
            order[count++] = i + 1;  // viz: take
            taken[i]++;
            if (taken[i] < chutes[i].length) resting.add(new long[] {minute + c + 1, i});
        }
        return minute;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int c = in.nextInt();
        int[][] chutes = new int[q][];
        int total = 0;
        for (int i = 0; i < q; i++) {
            int s = in.nextInt();
            chutes[i] = new int[s];
            total += s;
            for (int j = 0; j < s; j++) chutes[i][j] = in.nextInt();
        }
        int[] order = new int[total];
        System.out.println(loadingOrder(chutes, c, order));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < total; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(out);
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
