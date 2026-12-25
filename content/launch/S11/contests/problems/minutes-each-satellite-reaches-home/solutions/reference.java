import java.io.*;
import java.util.*;

public class Main {
    static int[] cuts, up, size, home, first, next, item, U, V, stackA, stackB, stackOld;
    static long[] credit;
    static long clock = 0;
    static int used = 0, top = 0;

    static void place(int i, int lo, int hi, int a, int b, int link) {
        if (b <= lo || hi <= a) return;
        if (a <= lo && hi <= b) {
            item[used] = link;
            next[used] = first[i];
            first[i] = used++;
            return;
        }
        int mid = (lo + hi) / 2;
        place(2 * i, lo, mid, a, b, link);
        place(2 * i + 1, mid, hi, a, b, link);
    }

    static int root(int x) {
        while (up[x] != x) x = up[x];
        return x;
    }

    static void walk(int i, int lo, int hi) {
        int mark = top;
        for (int e = first[i]; e >= 0; e = next[e]) {
            int a = root(U[item[e]]), b = root(V[item[e]]);
            if (a == b) continue;
            if (size[a] < size[b]) {
                int s = a; a = b; b = s;
            }
            int old = home[a], child = home[b];
            int both = old | child;
            credit[a] += (old - both) * clock;
            credit[b] += (child - both) * clock - credit[a];
            up[b] = a;
            size[a] += size[b];
            home[a] = both;
            stackA[top] = a; stackB[top] = b; stackOld[top] = old; top++;  // viz: join
        }
        if (hi - lo == 1) {
            clock += cuts[hi] - cuts[lo];  // viz: pass
        } else {
            int mid = (lo + hi) / 2;
            walk(2 * i, lo, mid);
            walk(2 * i + 1, mid, hi);
        }
        while (top > mark) {
            top--;
            int a = stackA[top], b = stackB[top], old = stackOld[top];
            int both = home[a];
            credit[b] += credit[a] + (both - home[b]) * clock;
            credit[a] += (both - old) * clock;
            up[b] = b;
            size[a] -= size[b];
            home[a] = old;
        }
    }

    static int lower(int[] values, int count, int x) {
        int lo = 0, hi = count;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // link i joins u[i] and v[i] from minute l[i] to r[i]. Return the online minutes of satellites 1..n.
    static long[] minutesOnline(int n, int t, int[] gateways, int[] u, int[] v, int[] l, int[] r) {
        int m = u.length;
        int[] raw = new int[2 * m + 2];
        raw[0] = 1;
        raw[1] = t + 1;
        for (int i = 0; i < m; i++) {
            raw[2 + 2 * i] = l[i];
            raw[3 + 2 * i] = r[i] + 1;
        }
        Arrays.sort(raw);
        cuts = new int[raw.length];
        int count = 0;
        for (int x : raw) if (count == 0 || cuts[count - 1] != x) cuts[count++] = x;
        int pieces = count - 1;
        U = u;
        V = v;
        first = new int[4 * pieces];
        Arrays.fill(first, -1);
        next = new int[m * 40 + 1];
        item = new int[m * 40 + 1];
        for (int i = 0; i < m; i++) place(1, 0, pieces, lower(cuts, count, l[i]), lower(cuts, count, r[i] + 1), i);
        up = new int[n + 1];
        for (int i = 0; i <= n; i++) up[i] = i;
        size = new int[n + 1];
        Arrays.fill(size, 1);
        home = new int[n + 1];
        credit = new long[n + 1];
        stackA = new int[n + 1];
        stackB = new int[n + 1];
        stackOld = new int[n + 1];
        for (int g : gateways) home[g] = 1;
        walk(1, 0, pieces);
        long[] answer = new long[n];
        for (int x = 1; x <= n; x++) answer[x - 1] = credit[x] + home[x] * clock;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int[] gateways = new int[s];
        for (int i = 0; i < s; i++) gateways[i] = in.nextInt();
        int[] u = new int[m], v = new int[m], l = new int[m], r = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : minutesOnline(n, t, gateways, u, v, l, r)) out.append(x).append(' ');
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
