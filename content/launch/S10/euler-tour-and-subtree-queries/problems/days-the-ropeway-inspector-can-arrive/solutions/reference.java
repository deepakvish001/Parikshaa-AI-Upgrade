import java.io.*;
import java.util.*;

public class Main {
    // parent[u] for u = 2..n. Return the possible day numbers of station v, smallest first.
    static List<Integer> arrivalDays(int n, int[] parent, int v) {
        int[] head = new int[n + 1], next = new int[n + 1], order = new int[n], size = new int[n + 1], many = new int[n + 1];
        for (int u = 2; u <= n; u++) {
            next[u] = head[parent[u]];
            head[parent[u]] = u;
        }
        order[0] = 1;
        for (int i = 0, len = 1; i < len; i++)
            for (int c = head[order[i]]; c != 0; c = next[c]) order[len++] = c;
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        int before = 0;
        for (int at = v; at != 1; at = parent[at]) {
            for (int c = head[parent[at]]; c != 0; c = next[c])
                if (c != at) many[size[c]]++;  // viz: side
            before++;
        }
        long[] reach = new long[n / 64 + 1];
        reach[0] = 1;
        for (int s = 1; s <= n; s++) {
            for (int left = many[s], part = 1; left > 0; part *= 2) {
                int take = Math.min(part, left);
                int shift = s * take, words = shift / 64, bits = shift % 64;
                for (int i = reach.length - 1; i >= words; i--) {
                    long moved = reach[i - words] << bits;
                    if (bits != 0 && i > words) moved |= reach[i - words - 1] >>> (64 - bits);
                    reach[i] |= moved;  // viz: bundle
                }
                left -= take;
            }
        }
        List<Integer> days = new ArrayList<>();
        for (int i = 0; i < n; i++)
            if ((reach[i / 64] >>> (i % 64) & 1) != 0) days.add(before + 1 + i);
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), v = in.nextInt();
        int[] parent = new int[n + 1];
        for (int u = 2; u <= n; u++) parent[u] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int d : arrivalDays(n, parent, v)) out.append(d).append(' ');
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
