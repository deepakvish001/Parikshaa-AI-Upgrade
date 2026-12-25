import java.io.*;
import java.util.*;

public class Main {
    // events: {1, s, c1, ..., cm} or {2, j}. Return the smallest price after each event.
    static long[] ovenCosts(int m, int[] places, long[][] events) {
        final long BASE = 1L << 30;
        int spots = m + 1, q = events.length, known = 0;
        int[] room = new int[spots];
        room[0] = 1 << 30;
        System.arraycopy(places, 0, room, 1, m);
        long[][] prices = new long[q][];
        int[] at = new int[q];
        List<PriorityQueue<Long>> heaps = new ArrayList<>();
        for (int i = 0; i < spots * spots; i++) heaps.add(new PriorityQueue<>());
        long total = 0;
        long[] answer = new long[q];
        long[][] w = new long[spots][spots];
        int[][] mover = new int[spots][spots];
        for (int e = 0; e < q; e++) {
            long[] event = events[e];
            for (int x = 0; x < spots; x++)
                for (int y = 0; y < spots; y++) {
                    PriorityQueue<Long> h = heaps.get(x * spots + y);
                    while (!h.isEmpty() && at[(int) (h.peek() & 32767)] != x) h.poll();
                    mover[x][y] = -1;
                    if (h.isEmpty()) continue;
                    long top = h.peek();
                    w[x][y] = (top >> 15) - BASE;
                    mover[x][y] = (int) (top & 32767);
                }
            int who = -1;
            long[] dist = new long[spots];
            if (event[0] == 1) {
                who = known++;
                dist = Arrays.copyOfRange(event, 1, spots + 1);
                prices[who] = dist.clone();
                at[who] = -1;
            } else {
                room[(int) event[1]]++;
            }
            int[] from = new int[spots];
            Arrays.fill(from, -1);
            boolean changed = true;
            while (changed) {
                changed = false;
                for (int x = 0; x < spots; x++)
                    for (int y = 0; y < spots; y++)
                        if (mover[x][y] >= 0 && dist[x] + w[x][y] < dist[y]) {
                            dist[y] = dist[x] + w[x][y];
                            from[y] = x;
                            changed = true;
                        }
            }
            int target = 0;
            if (who >= 0) {
                for (int x = 1; x < spots; x++)
                    if (room[x] > 0 && dist[x] < dist[target]) target = x;
            } else {
                target = (int) event[1];
            }
            total += dist[target];  // viz: event
            int[] crystal = new int[spots + 1], spot = new int[spots + 1];
            int n = 0, y = target;
            while (from[y] >= 0) {
                crystal[n] = mover[from[y]][y];
                spot[n++] = y;
                y = from[y];
            }
            room[target]--;
            if (who >= 0) {
                crystal[n] = who;
                spot[n++] = y;
            } else {
                room[y]++;
            }
            for (int i = 0; i < n; i++) {
                int c = crystal[i], to = spot[i];
                at[c] = to;
                for (int z = 0; z < spots; z++)
                    if (z != to)
                        heaps.get(to * spots + z).add(((prices[c][z] - prices[c][to] + BASE) << 15) + c);
            }
            answer[e] = total;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        int[] places = new int[m];
        for (int i = 0; i < m; i++) places[i] = in.nextInt();
        long[][] events = new long[q][];
        for (int i = 0; i < q; i++) {
            long kind = in.nextLong();
            events[i] = new long[kind == 1 ? m + 2 : 2];
            events[i][0] = kind;
            for (int j = 1; j < events[i].length; j++) events[i][j] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long x : ovenCosts(m, places, events)) out.append(x).append('\n');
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
