import java.io.*;
import java.util.*;

public class Main {
    // The sledges of one cavern as {rest, load, child}, the longest rest first. child is 0 towards cavern 1.
    static List<long[]> sledges(List<Integer> kids, long[] load, long[] ride, long[] down) {
        List<long[]> items = new ArrayList<>();
        for (int c : kids) items.add(new long[] {ride[c] + down[c], load[c], c});
        return items;
    }

    static void order(List<long[]> items) {
        items.sort((x, y) -> Long.compare(y[0], x[0]));
    }

    // up[i], load[i], ride[i] for i = 2..n. Return the answers at places 1..n.
    static long[] finishTimes(int n, int[] up, long[] load, long[] ride) {
        List<List<Integer>> kids = new ArrayList<>();
        for (int i = 0; i <= n; i++) kids.add(new ArrayList<>());
        for (int i = 2; i <= n; i++) kids.get(up[i]).add(i);
        long[] down = new long[n + 1], above = new long[n + 1], answer = new long[n + 1];
        for (int v = n; v >= 1; v--) {
            List<long[]> items = sledges(kids.get(v), load, ride, down);
            order(items);
            long clock = 0;
            for (long[] x : items) {
                clock += x[1];
                down[v] = Math.max(down[v], clock + x[0]);
            }
        }
        for (int v = 1; v <= n; v++) {
            List<long[]> items = sledges(kids.get(v), load, ride, down);
            if (v > 1) items.add(new long[] {above[v], load[v], 0});
            order(items);
            int d = items.size();
            long[] before = new long[d + 1];
            long clock = 0;
            for (int i = 0; i < d; i++) {
                clock += items.get(i)[1];
                before[i + 1] = Math.max(before[i], clock + items.get(i)[0]);
            }
            answer[v] = before[d];  // viz: start
            long after = 0;
            for (int i = d - 1; i >= 0; i--) {
                long[] x = items.get(i);
                int c = (int) x[2];
                if (c > 0) above[c] = ride[c] + Math.max(before[i], after - x[1]);
                after = Math.max(after, clock + x[0]);
                clock -= x[1];
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] up = new int[n + 1];
        long[] load = new long[n + 1], ride = new long[n + 1];
        for (int i = 2; i <= n; i++) {
            up[i] = in.nextInt();
            load[i] = in.nextLong();
            ride[i] = in.nextLong();
        }
        long[] answer = finishTimes(n, up, load, ride);
        StringBuilder out = new StringBuilder();
        for (int v = 1; v <= n; v++) out.append(answer[v]).append('\n');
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
