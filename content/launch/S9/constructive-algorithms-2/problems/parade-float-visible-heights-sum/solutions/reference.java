import java.io.*;
import java.util.*;

public class Main {
    // Return the n heights from front to back, or an empty array when no line works.
    static int[] floatLine(int n, int m, long k) {
        long need = k - n;
        long low = (long) (m - 1) * m / 2;
        long high = (long) (m - 1) * (2L * n - m) / 2;
        if (need < low || need > high) return new int[0];
        int[] seen = new int[m];
        for (int i = 0; i < m - 1; i++) seen[i] = i + 1;
        long extra = need - low;
        for (int i = m - 2; extra > 0; i--) {
            long step = Math.min(extra, n - m);
            seen[i] += (int) step;
            extra -= step;
        }
        seen[m - 1] = n;
        boolean[] chosen = new boolean[n + 1];
        for (int v : seen) chosen[v] = true;
        int[] line = new int[n];
        int size = 0;
        int lowH = 1;
        for (int tall : seen) {
            line[size++] = tall;  // viz: tall
            for (; lowH < tall; lowH++) {
                if (!chosen[lowH]) line[size++] = lowH;  // viz: fill
            }
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long k = in.nextLong();
        int[] line = floatLine(n, m, k);
        if (line.length == 0) {
            System.out.println(-1);
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(line[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(sb);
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
