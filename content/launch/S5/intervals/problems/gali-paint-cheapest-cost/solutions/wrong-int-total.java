import java.io.*;
import java.util.*;

// Wrong: the right sweep, but it keeps the total in an int. A long lane with costly painters
// passes 2147483647 (the total can reach 10^10), and the int wraps around to a wrong number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int length = in.nextInt(), n = in.nextInt();
            int[][] offers = new int[n][3];
            for (int i = 0; i < n; i++) {
                offers[i][0] = in.nextInt();
                offers[i][1] = in.nextInt();
                offers[i][2] = in.nextInt();
            }
            Arrays.sort(offers, (a, b) -> Integer.compare(a[0], b[0]));
            PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
            int i = 0, x = 0, total = 0;
            boolean ok = true;
            while (x < length) {
                while (i < n && offers[i][0] <= x) {
                    heap.add(new int[] {offers[i][2], offers[i][1]});
                    i++;
                }
                while (!heap.isEmpty() && heap.peek()[1] <= x) heap.poll();
                if (heap.isEmpty()) {
                    ok = false;
                    break;
                }
                int nxt = Math.min(heap.peek()[1], length);
                if (i < n) nxt = Math.min(nxt, offers[i][0]);
                total += heap.peek()[0] * (nxt - x);
                x = nxt;
            }
            out.append(ok ? total : -1).append('\n');
        }
        System.out.print(out);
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
