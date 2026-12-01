import java.io.*;
import java.util.*;

public class Main {
    // One tawa: the plates are cooked one after another, from minute 0.
    // Friend i's plate takes cook[i] minutes on the tawa, then the friend eats for eat[i] minutes.
    // Exchange argument: the slowest eater should get the plate first, so sort by eat, largest first.
    static long finishTime(long[] cook, long[] eat) {
        int n = cook.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(eat[y], eat[x]));
        long clock = 0, best = 0;
        for (int i : order) {
            long c = cook[i], e = eat[i];
            clock += c;  // viz: cook
            long done = clock + e;
            best = Math.max(best, done);  // viz: done
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] cook = new long[n], eat = new long[n];
            for (int i = 0; i < n; i++) {
                cook[i] = in.nextLong();
                eat[i] = in.nextLong();
            }
            out.append(finishTime(cook, eat)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
