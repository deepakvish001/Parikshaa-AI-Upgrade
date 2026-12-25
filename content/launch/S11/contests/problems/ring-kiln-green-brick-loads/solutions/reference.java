import java.io.*;
import java.util.*;

public class Main {
    // cap has n numbers, load j has stretch l[j]..r[j] with chambers from 1. Return the number placed.
    static int maxLoads(int n, int[] cap, int[] l, int[] r) {
        int m = l.length;
        int[] head = new int[n];
        int[] next = new int[m];
        java.util.Arrays.fill(head, -1);
        for (int j = 0; j < m; j++) {
            next[j] = head[l[j] - 1];
            head[l[j] - 1] = j;
        }
        java.util.PriorityQueue<Integer> waiting = new java.util.PriorityQueue<>();
        int done = 0;
        for (int step = 0; step < 2 * n; step++) {
            int i = step % n;
            for (int j = head[i]; j >= 0; j = next[j]) waiting.add(step + (r[j] - l[j] + n) % n);
            while (!waiting.isEmpty() && waiting.peek() < step) waiting.poll();
            int room = cap[i];
            while (room > 0 && !waiting.isEmpty()) {
                waiting.poll();  // viz: put
                room--;
                if (step >= n) done++;
            }
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] cap = new int[n];
        for (int i = 0; i < n; i++) cap[i] = in.nextInt();
        int[] l = new int[m], r = new int[m];
        for (int j = 0; j < m; j++) {
            l[j] = in.nextInt();
            r[j] = in.nextInt();
        }
        System.out.println(maxLoads(n, cap, l, r));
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
