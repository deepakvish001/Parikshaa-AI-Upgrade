import java.io.*;
import java.util.*;

public class Main {
    // Return, for each target rank, the fewest further lots needed, or -1.
    static int[] lotsNeeded(int s, long p, long t, long e, int[] d, int[] solved, long[] pen, int[] targets) {
        int m = solved.length;
        long[][] table = new long[m][];
        for (int j = 0; j < m; j++) table[j] = new long[] {solved[j], pen[j]};
        Arrays.sort(table, (a, b) -> a[0] != b[0] ? Long.compare(b[0], a[0]) : Long.compare(a[1], b[1]));
        int[] order = d.clone();
        Arrays.sort(order);
        int[] ranks = new int[order.length + 1];
        long clock = t, penalty = p;
        int have = s, k = 0, size = 0;
        while (true) {
            int lo = 0, hi = m;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (table[mid][0] > have || (table[mid][0] == have && table[mid][1] < penalty)) lo = mid + 1;
                else hi = mid;
            }
            ranks[size++] = 1 + lo;  // viz: rank
            if (k == order.length || clock + order[k] > e) break;
            clock += order[k];
            penalty += clock;
            have++;
            k++;
        }
        int[] answer = new int[targets.length];
        for (int i = 0; i < targets.length; i++) {
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ranks[mid] <= targets[i]) hi = mid;
                else lo = mid + 1;
            }
            answer[i] = lo < size ? lo : -1;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt(), s = in.nextInt();
        long p = in.nextLong(), t = in.nextLong(), e = in.nextLong();
        int[] d = new int[n], solved = new int[m], targets = new int[q];
        long[] pen = new long[m];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int j = 0; j < m; j++) {
            solved[j] = in.nextInt();
            pen[j] = in.nextLong();
        }
        for (int i = 0; i < q; i++) targets[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : lotsNeeded(s, p, t, e, d, solved, pen, targets)) out.append(x).append(' ');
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
