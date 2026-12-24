import java.io.*;
import java.util.*;

public class Main {
    // guests[i] is {t, p, d} in arrival order. Return {minute, room} for each.
    static long[][] giveRooms(int m, int[][] guests) {
        TreeSet<Integer> vacant = new TreeSet<>();
        for (int room = 1; room <= m; room++) vacant.add(room);
        PriorityQueue<long[]> busy = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        long now = 0;
        long[][] answers = new long[guests.length][];
        for (int i = 0; i < guests.length; i++) {
            int t = guests[i][0], p = guests[i][1], d = guests[i][2];
            now = Math.max(now, t);
            if (vacant.isEmpty()) now = Math.max(now, busy.peek()[0]);
            while (!busy.isEmpty() && busy.peek()[0] <= now) vacant.add((int) busy.poll()[1]);
            Integer ahead = vacant.ceiling(p), behind = vacant.floor(p);  // viz: seek
            int room = ahead == null || (behind != null && p - behind <= ahead - p) ? behind : ahead;
            vacant.remove(room);
            busy.add(new long[] {now + d, room});
            answers[i] = new long[] {now, room};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[][] guests = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < 3; k++) guests[i][k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] pair : giveRooms(m, guests)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
