import java.io.*;
import java.util.*;

public class Main {
    // rules[i] = {a, b}: job b waits for job a. Jobs are 1..n, time[0] is job 1.
    static long readyTime(int n, int[] time, int[][] rules) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i < n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n];
        for (int[] r : rules) {
            after.get(r[0] - 1).add(r[1] - 1);
            waiting[r[1] - 1]++;
        }
        long[] start = new long[n], finish = new long[n];
        int[] order = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++)
            if (waiting[i] == 0) order[size++] = i;
        long best = 0;
        for (int head = 0; head < size; head++) {
            int job = order[head];
            finish[job] = start[job] + time[job];  // viz: job
            best = Math.max(best, finish[job]);
            for (int other : after.get(job)) {
                start[other] = Math.max(start[other], finish[job]);
                if (--waiting[other] == 0) order[size++] = other;
            }
        }
        return size == n ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] time = new int[n];
        for (int i = 0; i < n; i++) time[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        System.out.println(readyTime(n, time, rules));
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
