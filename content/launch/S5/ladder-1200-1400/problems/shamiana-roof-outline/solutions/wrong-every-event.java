import java.io.*;
import java.util.*;

// Bug: prints a point at every position where a roof starts or ends, even when the outline height
// does not change there, so the outline has extra points like "7 2" after "6 2".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] t = new long[n][3];
        long[] xs = new long[2 * n];
        for (int i = 0; i < n; i++) {
            t[i][0] = in.nextLong();
            t[i][1] = in.nextLong();
            t[i][2] = in.nextLong();
            xs[2 * i] = t[i][0];
            xs[2 * i + 1] = t[i][1];
        }
        Arrays.sort(xs);
        Arrays.sort(t, (a, b) -> Long.compare(a[0], b[0]));
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(b[0], a[0]));
        int k = 0;
        StringBuilder sb = new StringBuilder();
        int cnt = 0;
        for (int q = 0; q < xs.length; q++) {
            if (q > 0 && xs[q] == xs[q - 1]) continue;
            long x = xs[q];
            while (k < n && t[k][0] <= x) {
                heap.add(new long[] {t[k][2], t[k][1]});
                k++;
            }
            while (!heap.isEmpty() && heap.peek()[1] <= x) heap.poll();
            long cur = heap.isEmpty() ? 0 : heap.peek()[0];
            sb.append(x).append(' ').append(cur).append('\n');
            cnt++;
        }
        System.out.print(cnt + "\n" + sb);
    }
}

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
