import java.io.*;
import java.util.*;

public class Main {
    static long[] arrive, need, urg;

    // Job a comes before job b: more urgent, then earlier, then smaller number. Long.compare, never subtraction.
    static int cmp(int a, int b) {
        if (urg[a] != urg[b]) return Long.compare(urg[b], urg[a]);
        if (arrive[a] != arrive[b]) return Long.compare(arrive[a], arrive[b]);
        return Integer.compare(a, b);
    }

    static long totalWait;
    static int pauses;

    // WRONG: when a phone arrives at the very minute the running repair ends, it treats the arrival as
    // coming first: a more urgent arrival then "pauses" a repair with 0 minutes left, which finishes later.
    // Event loop: the technician works on `running` until it finishes or until the next arrival,
    // whichever is first. At an arrival, if the best waiting job comes before `running`, he pauses it.
    // A paused job goes back into the heap with the minutes it still needs (rem).
    // Returns the job numbers in the order they finish; totalWait and pauses are set as well.
    static int[] runDesk(int n) {
        Integer[] order = new Integer[n];
        for (int j = 0; j < n; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> arrive[a] != arrive[b] ? Long.compare(arrive[a], arrive[b]) : Integer.compare(a, b));
        PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> cmp(a, b));
        long[] rem = need.clone();
        int[] done = new int[n];
        int cnt = 0, nxt = 0, running = -1;
        long now = 0;
        totalWait = 0;
        pauses = 0;
        while (cnt < n) {
            if (running == -1) {
                if (heap.isEmpty() && nxt < n) now = Math.max(now, arrive[order[nxt]]);  // idle until the next arrival
                while (nxt < n && arrive[order[nxt]] <= now) heap.add(order[nxt++]);
                running = heap.poll();
            }
            long end = now + rem[running];
            if (nxt == n || end < arrive[order[nxt]]) {  // WRONG: should be <=
                now = end;
                rem[running] = 0;
                done[cnt++] = running + 1;
                totalWait += now - arrive[running] - need[running];
                running = -1;
            } else {
                long t = arrive[order[nxt]];
                rem[running] -= t - now;
                now = t;
                while (nxt < n && arrive[order[nxt]] == now) heap.add(order[nxt++]);
                if (cmp(heap.peek(), running) < 0) {
                    heap.add(running);
                    pauses++;
                    running = -1;
                }
            }
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            arrive = new long[n];
            need = new long[n];
            urg = new long[n];
            for (int j = 0; j < n; j++) {
                arrive[j] = in.nextLong();
                need[j] = in.nextLong();
                urg[j] = in.nextLong();
            }
            int[] done = runDesk(n);
            for (int q = 0; q < n; q++) {
                if (q > 0) sb.append(' ');
                sb.append(done[q]);
            }
            sb.append('\n').append(totalWait).append(' ').append(pauses).append('\n');
        }
        System.out.print(sb);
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
