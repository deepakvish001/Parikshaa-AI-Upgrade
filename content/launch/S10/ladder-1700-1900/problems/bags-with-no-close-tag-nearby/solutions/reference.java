import java.io.*;
import java.util.*;

public class Main {
    // position (from 1) of the latest earlier look-alike of each bag, 0 if none
    static int[] nearestBefore(long[] w, long D) {
        long[] keys = w.clone();
        Arrays.sort(keys);
        int count = 0;
        for (long x : keys)
            if (count == 0 || keys[count - 1] != x) keys[count++] = x;
        int size = 1;
        while (size < count) size *= 2;
        int[] tree = new int[2 * size], found = new int[w.length];
        for (int i = 1; i <= w.length; i++) {
            int a = size + lowest(keys, count, w[i - 1] - D);
            int b = size + lowest(keys, count, w[i - 1] + D + 1);
            int best = 0;
            for (; a < b; a >>= 1, b >>= 1) {
                if ((a & 1) != 0) best = Math.max(best, tree[a++]);
                if ((b & 1) != 0) best = Math.max(best, tree[--b]);
            }
            found[i - 1] = best;
            for (int node = size + lowest(keys, count, w[i - 1]); node > 0; node >>= 1) tree[node] = i;
        }
        return found;
    }

    static int lowest(long[] keys, int count, long x) {
        int low = 0, high = count;
        while (low < high) {
            int mid = (low + high) / 2;
            if (keys[mid] < x) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static int[] countClear(long[] w, long D, int[][] queries) {
        int n = w.length, q = queries.length;
        int[] left = nearestBefore(w, D);
        long[] reversed = new long[n];
        for (int i = 0; i < n; i++) reversed[i] = w[n - 1 - i];
        int[] back = nearestBefore(reversed, D);
        List<List<int[]>> changes = new ArrayList<>();
        for (int i = 0; i < n + 2; i++) changes.add(new ArrayList<>());
        for (int i = 1; i <= n; i++) {
            int low = left[i - 1] + 1, high = n - back[n - i];
            changes.get(low).add(new int[] {i, high, 1});
            changes.get(i + 1).add(new int[] {i, high, -1});  // viz: bag
        }
        int[] head = new int[n + 1], link = new int[q], tree = new int[n + 2], answer = new int[q];
        Arrays.fill(head, -1);
        for (int k = 0; k < q; k++) {
            link[k] = head[queries[k][0]];
            head[queries[k][0]] = k;
        }
        for (int l = 1; l <= n; l++) {
            for (int[] change : changes.get(l)) {
                for (int at = change[0]; at <= n; at += at & -at) tree[at] += change[2];
                for (int at = change[1] + 1; at <= n; at += at & -at) tree[at] -= change[2];
            }
            for (int k = head[l]; k >= 0; k = link[k]) {
                int total = 0;
                for (int at = queries[k][1]; at > 0; at &= at - 1) total += tree[at];
                answer[k] = total;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long D = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : countClear(w, D, queries)) out.append(x).append('\n');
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
