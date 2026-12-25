import java.io.*;
import java.util.*;

public class Main {
    // speed[j] is for counter j (from 0 here). Return {last finish, busiest counter from 1}.
    static long[] billingDay(int c, int[] speed, int[] arrive, int[] items) {
        PriorityQueue<long[]> idle = new PriorityQueue<>((a, b) ->
                a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        PriorityQueue<long[]> busy = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        for (int j = 0; j < c; j++) idle.add(new long[] {speed[j], j});
        int[] served = new int[c];
        long now = 0, last = 0;
        for (int i = 0; i < arrive.length; i++) {
            now = Math.max(now, arrive[i]);
            if (idle.isEmpty()) now = Math.max(now, busy.peek()[0]);
            while (!busy.isEmpty() && busy.peek()[0] <= now) {
                int j = (int) busy.poll()[1];
                idle.add(new long[] {speed[j], j});
            }
            int j = (int) idle.poll()[1];
            long end = now + (long) items[i] * speed[j];
            busy.add(new long[] {end, j});  // viz: serve
            served[j]++;
            last = Math.max(last, end);
        }
        int best = 0;
        for (int j = 1; j < c; j++)
            if (served[j] > served[best]) best = j;
        return new long[] {last, best + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt(), n = in.nextInt();
        int[] speed = new int[c];
        for (int j = 0; j < c; j++) speed[j] = in.nextInt();
        int[] arrive = new int[n];
        int[] items = new int[n];
        for (int i = 0; i < n; i++) {
            arrive[i] = in.nextInt();
            items[i] = in.nextInt();
        }
        long[] answer = billingDay(c, speed, arrive, items);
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
