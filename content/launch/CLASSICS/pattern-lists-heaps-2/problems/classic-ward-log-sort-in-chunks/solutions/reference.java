import java.io.*;
import java.util.*;

public class Main {
    // Sort lines in place. Return the number of merge passes.
    static int externalSort(int[] lines, int m, int f) {
        int n = lines.length;
        for (int i = 0; i < n; i += m) Arrays.sort(lines, i, Math.min(n, i + m));
        int[] src = lines.clone();
        int[] out = new int[n];
        int passes = 0;
        for (long len = m; len < n; len *= f) {
            for (long start = 0; start < n; start += len * f) {
                int stop = (int) Math.min(n, start + len * f);
                PriorityQueue<long[]> front = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
                for (long i = start; i < stop; i += len) front.add(new long[] {src[(int) i], i});
                int at = (int) start;
                while (!front.isEmpty()) {
                    long[] top = front.poll();
                    out[at++] = (int) top[0];
                    int next = (int) top[1] + 1;
                    if (next < stop && (next - start) % len != 0) front.add(new long[] {src[next], next});
                }  // viz: merge
            }
            int[] swap = src;
            src = out;
            out = swap;
            passes++;  // viz: pass
        }
        System.arraycopy(src, 0, lines, 0, n);
        return passes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), f = in.nextInt();
        int[] lines = new int[n];
        for (int i = 0; i < n; i++) lines[i] = in.nextInt();
        System.out.println(externalSort(lines, m, f));
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < n; i++) text.append(i > 0 ? " " : "").append(lines[i]);
        System.out.println(text);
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
