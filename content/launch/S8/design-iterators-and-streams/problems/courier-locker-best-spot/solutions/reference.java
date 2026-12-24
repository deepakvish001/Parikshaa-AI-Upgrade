import java.io.*;
import java.util.*;

public class Main {
    static class LockerPlanner {
        private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        private final PriorityQueue<Integer> high = new PriorityQueue<>();
        private long lowSum = 0, highSum = 0;
        long[] add(int x) {
            if (!low.isEmpty() && x > low.peek()) {
                high.add(x);
                highSum += x;
            } else {
                low.add(x);
                lowSum += x;
            }
            if (low.size() > high.size() + 1) {
                int v = low.poll();
                high.add(v);
                lowSum -= v;
                highSum += v;
            } else if (high.size() > low.size()) {
                int v = high.poll();
                low.add(v);
                highSum -= v;
                lowSum += v;
            }
            long spot = low.peek();
            long total = spot * low.size() - lowSum + highSum - spot * high.size();
            return new long[] {spot, total};  // viz: add
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        LockerPlanner planner = new LockerPlanner();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long[] answer = planner.add(in.nextInt());
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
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
