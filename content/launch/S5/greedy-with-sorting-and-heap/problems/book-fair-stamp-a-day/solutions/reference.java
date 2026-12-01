import java.io.*;
import java.util.*;

public class Main {
    // Stall i gives its stamp on every day from starts[i] to ends[i]. One stamp per day.
    // Walk the days in order. On each day, of all open stalls not yet visited,
    // visit the one that closes first: it has the least time left.
    static int mostStamps(long[] starts, long[] ends) {
        int n = starts.length;
        Integer[] order = new Integer[n];
        for (int j = 0; j < n; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> Long.compare(starts[a], starts[b]));
        PriorityQueue<Long> openEnds = new PriorityQueue<>();  // min-heap of last days
        int i = 0;
        long day = 0;
        int stamps = 0;
        while (i < n || !openEnds.isEmpty()) {
            if (openEnds.isEmpty() && i < n && day < starts[order[i]]) {
                day = starts[order[i]];  // nothing is open: jump to the next opening day
            }
            while (i < n && starts[order[i]] <= day) {
                openEnds.add(ends[order[i]]);
                i++;
            }
            while (!openEnds.isEmpty() && openEnds.peek() < day) {
                openEnds.poll();  // viz: expire
            }
            if (!openEnds.isEmpty()) {
                openEnds.poll();
                stamps++;  // viz: take
                day++;
            }
        }
        return stamps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] starts = new long[n], ends = new long[n];
            for (int j = 0; j < n; j++) {
                starts[j] = in.nextLong();
                ends[j] = in.nextLong();
            }
            out.append(mostStamps(starts, ends)).append('\n');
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
