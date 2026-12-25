import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the visits of days 1..n; question k is (l[k], r[k]). Return q answers.
    static int[] goneAndBack(int n, int[] a, int q, int[] l, int[] r) {
        int[] nxt = new int[n + 1], last = new int[35001], tree = new int[n + 1], answer = new int[q];
        for (int day = 1; day <= n; day++) {
            int e = a[day - 1];
            if (last[e] > 0) nxt[last[e]] = day;
            last[e] = day;
        }
        long[] order = new long[q];
        for (int i = 0; i < q; i++) order[i] = ((long) l[i] << 32) | i;
        Arrays.sort(order);
        int day = 1, added = 0;
        for (long key : order) {
            int k = (int) key;
            for (; day < l[k]; day++) {
                if (nxt[day] > 0) {
                    added++;  // viz: add
                    for (int x = nxt[day]; x <= n; x += x & -x) tree[x]++;
                }
            }
            int below = 0;
            for (int x = r[k]; x > 0; x -= x & -x) below += tree[x];
            answer[k] = added - below;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], l = new int[q], r = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : goneAndBack(n, a, q, l, r)) out.append(v).append('\n');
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
