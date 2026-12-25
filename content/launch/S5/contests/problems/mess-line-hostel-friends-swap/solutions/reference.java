import java.io.*;
import java.util.*;

public class Main {
    // h[i] and r[i] are the hostel and roll number of the i-th student. Return the smallest line.
    static int[] bestLine(int n, int[] h, int[] r) {
        int[] nxt = new int[n];
        int[] last = new int[n + 1];
        Arrays.fill(nxt, -1);
        Arrays.fill(last, -1);
        PriorityQueue<int[]> fronts = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        for (int i = 0; i < n; i++) {
            if (last[h[i]] >= 0) nxt[last[h[i]]] = i;
            else fronts.add(new int[] {r[i], i});
            last[h[i]] = i;
        }
        int[] line = new int[n];
        int size = 0;
        while (!fronts.isEmpty()) {
            int[] top = fronts.poll();
            line[size++] = top[0];  // viz: pick
            int i = top[1];
            if (nxt[i] >= 0) fronts.add(new int[] {r[nxt[i]], nxt[i]});
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        int[] r = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : bestLine(n, h, r)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
