import java.io.*;
import java.util.*;

public class Main {
    // WRONG: keeps the total waiting time in an int. With one busy machine and many long jobs it passes
    // 2147483647 and wraps around.
    // Jobs go in order of arrival minute, and on a tie in order of job number.
    // freeM: a min-heap of the numbers of free machines.
    // busy: a min-heap of {minute the machine becomes free, machine number}, compared with Long.compare.
    // Returns {total waiting minutes, minute the last job ends, machine with the most jobs}.
    static long[] runShop(int m, long[] arrive, long[] dur) {
        int n = arrive.length;
        Integer[] order = new Integer[n];
        for (int j = 0; j < n; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> arrive[a] != arrive[b] ? Long.compare(arrive[a], arrive[b]) : Integer.compare(a, b));
        PriorityQueue<Integer> freeM = new PriorityQueue<>();
        for (int id = 1; id <= m; id++) freeM.add(id);
        PriorityQueue<long[]> busy = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        int[] jobsDone = new int[m + 1];
        int totalWait = 0;
        long lastEnd = 0;
        for (int job : order) {
            long s = arrive[job], d = dur[job];
            while (!busy.isEmpty() && busy.peek()[0] <= s) {
                freeM.add((int) busy.poll()[1]);
            }
            int mid;
            long start;
            if (!freeM.isEmpty()) {
                mid = freeM.poll();
                start = s;
            } else {
                long[] top = busy.poll();
                mid = (int) top[1];
                start = top[0];
            }
            totalWait += (int) (start - s);
            busy.add(new long[] {start + d, mid});
            jobsDone[mid]++;
            lastEnd = Math.max(lastEnd, start + d);
        }
        int busiest = 1;
        for (int id = 2; id <= m; id++)
            if (jobsDone[id] > jobsDone[busiest]) busiest = id;
        return new long[] {totalWait, lastEnd, busiest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            long[] arrive = new long[n];
            long[] dur = new long[n];
            for (int j = 0; j < n; j++) {
                arrive[j] = in.nextLong();
                dur[j] = in.nextLong();
            }
            long[] r = runShop(m, arrive, dur);
            out.append(r[0]).append(' ').append(r[1]).append(' ').append(r[2]).append('\n');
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
