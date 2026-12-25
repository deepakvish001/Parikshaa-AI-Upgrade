import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] nxt, int x) {
        while (nxt[x] != x) {
            nxt[x] = nxt[nxt[x]];
            x = nxt[x];
        }
        return x;
    }

    // transformer i has capacity cap[i] and leaves on day out[i].
    static int[] spareSizes(int[] cap, int[] out, int[] days, int[] needs) {
        int n = cap.length, q = days.length;
        long[] items = new long[n], leaving = new long[n], order = new long[q];
        for (int i = 0; i < n; i++) items[i] = cap[i] * 10000000L + out[i];
        Arrays.sort(items);
        int[] caps = new int[n], gonOn = new int[n], nxt = new int[n + 1], answer = new int[q];
        for (int i = 0; i < n; i++) {
            caps[i] = (int) (items[i] / 10000000L);
            gonOn[i] = (int) (items[i] % 10000000L);
            leaving[i] = gonOn[i] * 100000L + i;
        }
        for (int i = 0; i <= n; i++) nxt[i] = i;
        for (int i = 0; i < q; i++) order[i] = days[i] * 100000L + i;
        Arrays.sort(leaving);
        Arrays.sort(order);
        int gone = 0;
        for (long key : order) {
            int i = (int) (key % 100000L);
            while (gone < n && leaving[gone] / 100000L <= days[i]) {
                int p = (int) (leaving[gone] % 100000L);
                nxt[p] = p + 1;  // viz: leave
                gone++;
            }
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (caps[mid] < needs[i]) lo = mid + 1; else hi = mid;
            }
            int p = find(nxt, lo);
            answer[i] = p < n ? caps[p] : -1;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] cap = new int[n], out = new int[n], days = new int[q], needs = new int[q];
        for (int i = 0; i < n; i++) cap[i] = in.nextInt();
        for (int i = 0; i < n; i++) out[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            days[i] = in.nextInt();
            needs[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : spareSizes(cap, out, days, needs)) sb.append(x).append('\n');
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
