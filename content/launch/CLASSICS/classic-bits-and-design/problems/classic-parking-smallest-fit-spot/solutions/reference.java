import java.io.*;
import java.util.*;

public class Main {
    // spots[i] is the size of spot i + 1; an event is {1, v, s} or {2, v, 0}.
    static int[] parking(int[] spots, int[][] events) {
        List<PriorityQueue<Integer>> free = new ArrayList<>();
        for (int s = 0; s < 4; s++) free.add(new PriorityQueue<>());
        for (int i = 0; i < spots.length; i++) free.get(spots[i]).add(i + 1);
        int[] where = new int[100001];
        int[] out = new int[events.length];
        for (int k = 0; k < events.length; k++) {
            int[] e = events[k];
            int v = e[1];
            out[k] = -1;
            if (e[0] == 1) {
                for (int s = e[2]; s <= 3; s++) {
                    if (!free.get(s).isEmpty()) {
                        out[k] = free.get(s).poll();  // viz: take
                        where[v] = out[k];
                        break;
                    }
                }
            } else if (where[v] != 0) {
                out[k] = where[v];
                where[v] = 0;
                free.get(spots[out[k] - 1]).add(out[k]);  // viz: give
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] spots = new int[n];
        for (int i = 0; i < n; i++) spots[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : parking(spots, events)) sb.append(x).append('\n');
        System.out.print(sb);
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
