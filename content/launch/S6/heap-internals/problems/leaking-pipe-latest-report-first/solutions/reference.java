import java.io.*;
import java.util.*;

public class Main {
    // Return the pipe fixed at every message with p = 0 (0 if nothing leaks).
    static List<Integer> fixOrder(int[] p, int[] s) {
        int[] now = new int[100001];
        List<Integer> fixed = new ArrayList<>();
        PriorityQueue<int[]> heap = new PriorityQueue<>(
                (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
        for (int i = 0; i < p.length; i++) {
            if (p[i] > 0) {
                now[p[i]] = s[i];
                heap.add(new int[] {s[i], p[i]});  // viz: report
                continue;
            }
            while (!heap.isEmpty() && now[heap.peek()[1]] != heap.peek()[0])
                heap.poll();  // viz: old
            int pipe = heap.isEmpty() ? 0 : heap.poll()[1];
            now[pipe] = 0;
            fixed.add(pipe);  // viz: fix
        }
        return fixed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] p = new int[q], s = new int[q];
        for (int i = 0; i < q; i++) {
            p[i] = in.nextInt();
            s[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int pipe : fixOrder(p, s)) out.append(pipe).append(' ');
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
