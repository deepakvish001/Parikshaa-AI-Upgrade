import java.io.*;
import java.util.*;

public class Main {
    // crystal[1..n], sale[1..n]; index 0 is not used
    static long bestTour(int n, int[] crystal, int[] sale) {
        int[] number = new int[13 * n], end = new int[13 * n], low = new int[13 * n], high = new int[13 * n];
        int[] from = new int[4097];
        int total = 0, chain = 0;
        int[] value = new int[14], cut = new int[14];
        for (int i = 1; i <= n; i++) {
            int kept = 0, last = crystal[i], lastCut = i - 1;
            for (int j = 0; j <= chain; j++) {
                int wider = j < chain ? value[j] | crystal[i] : -1;
                if (wider == last) continue;
                int next = j < chain ? cut[j] : -1;
                number[total] = last;
                end[total] = i;
                low[total] = next + 1;
                high[total++] = lastCut;
                from[last + 1]++;
                value[kept] = last;
                cut[kept++] = lastCut;
                last = wider;
                lastCut = next;
            }
            chain = kept;
        }
        for (int v = 0; v < 4096; v++) from[v + 1] += from[v];
        int[] order = new int[total], put = Arrays.copyOf(from, 4097);
        for (int s = 0; s < total; s++) order[put[number[s]]++] = s;
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        best[0] = 0;
        for (int v = 0; v < 4096; v++) {
            int block = -1, at = 0;
            long most = -1;
            for (int x = from[v]; x < from[v + 1]; x++) {
                int s = order[x], i = end[s];
                if (low[s] != block) {
                    block = at = low[s];
                    most = -1;
                }
                for (; at <= high[s]; at++) if (best[at] >= 0) most = Math.max(most, best[at]);
                if (most >= 0 && best[i] < 0) best[i] = most + sale[i];
            }
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] crystal = new int[n + 1], sale = new int[n + 1];
        for (int i = 1; i <= n; i++) crystal[i] = in.nextInt();
        for (int i = 1; i <= n; i++) sale[i] = in.nextInt();
        System.out.println(bestTour(n, crystal, sale));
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
