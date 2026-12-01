import java.io.*;
import java.util.*;

public class Main {
    // WRONG: Java's PriorityQueue is a MIN-heap by default, so on a late plan this drops the SHORTEST
    // course instead of the longest one.
    // Take the courses in order of deadline. Keep the chosen ones in a heap of lengths.
    // If the plan runs past a deadline, drop the longest course chosen so far.
    // Returns {most courses, fewest total days for that many courses}.
    static long[] bestPlan(long[] dur, long[] due) {
        int n = dur.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Long.compare(due[a], due[b]));
        PriorityQueue<Long> heap = new PriorityQueue<>();
        long total = 0;
        for (int i : order) {
            long d = dur[i], e = due[i];
            heap.add(d);
            total += d;
            if (total > e) {
                long longest = heap.poll();
                total -= longest;
            }
        }
        return new long[] {heap.size(), total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] dur = new long[n];
            long[] due = new long[n];
            for (int i = 0; i < n; i++) {
                dur[i] = in.nextLong();
                due[i] = in.nextLong();
            }
            long[] r = bestPlan(dur, due);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
