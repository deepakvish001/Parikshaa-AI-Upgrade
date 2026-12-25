import java.io.*;
import java.util.*;

public class Main {
    static long[][] rooms;

    static long finish(int v, long t) {
        long s = rooms[v][0], o = rooms[v][1], width = rooms[v][2] - o;
        if (s == 0) return t;
        long target = t / 1440 * width + Math.min(Math.max(t % 1440 - o, 0L), width) + s;
        long days = (target - 1) / width;
        return days * 1440 + o + target - days * width;
    }

    static void relax(PriorityQueue<long[]> heap, long[] dist, int node, long t) {
        if (dist[node] < 0 || t < dist[node]) {
            dist[node] = t;
            heap.add(new long[] {t, node});
        }
    }

    // vans[i] = {f, p, r}, offices are counted from 0. Return the minute or -1.
    static long earliestArrival(int n, int start, int goal, long begin, long[][] vans, int[][] routes, long[][] drives) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
