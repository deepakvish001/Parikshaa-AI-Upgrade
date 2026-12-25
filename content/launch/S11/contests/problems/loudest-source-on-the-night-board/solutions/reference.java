import java.io.*;
import java.util.*;

public class Main {
    // b[i], m[i] for i = 1..n. Return the entries as {source, first minute}.
    static List<long[]> nightBoard(int n, long T, long[] b, long[] m) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i + 1;
        Arrays.sort(order, (x, y) -> {
            if (m[x] != m[y]) return Long.compare(m[x], m[y]);
            if (b[x] != b[y]) return Long.compare(b[y], b[x]);
            return Integer.compare(x, y);
        });
        List<long[]> st = new ArrayList<>();
        long last = Long.MIN_VALUE;
        for (int i : order) {
            if (m[i] == last) continue;
            last = m[i];
            long start = 0;  // viz: add
            while (!st.isEmpty()) {
                int j = (int) st.get(st.size() - 1)[0];
                long need = b[j] - b[i] + (i > j ? 1 : 0), d = m[i] - m[j];
                long first = need > 0 ? (need + d - 1) / d : 0;
                if (first > st.get(st.size() - 1)[1]) {
                    start = first;
                    break;
                }
                st.remove(st.size() - 1);
            }
            if (start <= T) st.add(new long[] {i, start});
        }
        return st;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong();
        long[] b = new long[n + 1];
        long[] m = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            b[i] = in.nextLong();
            m[i] = in.nextLong();
        }
        List<long[]> board = nightBoard(n, T, b, m);
        StringBuilder out = new StringBuilder();
        out.append(board.size()).append('\n');
        for (long[] e : board) out.append(e[0]).append(' ').append(e[1]).append('\n');
        System.out.print(out);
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
