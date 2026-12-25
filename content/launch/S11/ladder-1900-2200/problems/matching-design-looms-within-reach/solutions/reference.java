import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] list, int value) {
        int lo = 0, hi = list.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (list[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // c[i] is the design at place i + 1, queries holds {a, b}. Return one count a query.
    static long[] closePairs(int n, int d, int[] c, int[][] queries) {
        int[] size = new int[100001];
        for (int x : c) size[x]++;
        int[][] places = new int[100001][];
        for (int x = 1; x <= 100000; x++) places[x] = new int[size[x]];
        int[] fill = new int[100001];
        for (int i = 0; i < n; i++) places[c[i]][fill[c[i]]++] = i + 1;
        HashMap<Long, Long> seen = new HashMap<>();
        long[] answer = new long[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int a = queries[k][0], b = queries[k][1];
            long key = Math.min(a, b) * 1000000L + Math.max(a, b);
            Long known = seen.get(key);
            if (known == null) {
                int[] small = places[a], big = places[b];
                if (small.length > big.length) {
                    small = places[b];
                    big = places[a];
                }
                long total = 0;
                for (int p : small) total += below(big, p + d + 1) - below(big, p - d);
                known = total;
                seen.put(key, known);  // viz: count
            }
            answer[k] = known;  // viz: say
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), d = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long a : closePairs(n, d, c, queries)) out.append(a).append('\n');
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
