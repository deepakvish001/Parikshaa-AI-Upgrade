import java.io.*;
import java.util.*;

public class Main {
    // sum of min(gap, L) for L in low+1 .. high
    static long part(long gap, long low, long high) {
        long mid = Math.min(Math.max(gap, low), high);
        return (mid * (mid + 1) - low * (low + 1)) / 2 + gap * (high - mid);
    }

    static long totalAirtime(String s) {
        int n = s.length(), cap = 2 * n + 2, total = 1, last = 0;
        int[] nx = new int[cap * 26], link = new int[cap], len = new int[cap];
        ArrayList<TreeSet<Integer>> ends = new ArrayList<>(Collections.nCopies(cap, (TreeSet<Integer>) null));
        link[0] = -1;
        for (int i = 0; i < n; i++) {
            int c = s.charAt(i) - 'a', cur = total++, p = last;
            len[cur] = i + 1;
            ends.set(cur, new TreeSet<>(Collections.singletonList(i)));
            while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = link[p]; }
            if (p < 0) link[cur] = 0;
            else {
                int q = nx[p * 26 + c];
                if (len[q] == len[p] + 1) link[cur] = q;
                else {
                    int clone = total++;
                    System.arraycopy(nx, q * 26, nx, clone * 26, 26);
                    link[clone] = link[q];
                    len[clone] = len[p] + 1;
                    while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = clone; p = link[p]; }
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
        }
        int[] bucket = new int[n + 2], order = new int[total], born = new int[n];
        for (int v = 0; v < total; v++) bucket[len[v]]++;
        for (int i = 1; i < bucket.length; i++) bucket[i] += bucket[i - 1];
        for (int v = 0; v < total; v++) order[--bucket[len[v]]] = v;
        long sum = 0;
        for (int k = total - 1; k > 0; k--) {
            int v = order[k], p = link[v];
            long high = len[p];
            sum += ((long) len[v] * (len[v] + 1) - high * (high + 1)) / 2;
            TreeSet<Integer> big = ends.get(p), small = ends.get(v);
            if (big == null) big = small;
            else {
                if (big.size() < small.size()) {
                    TreeSet<Integer> t = big;
                    big = small;
                    small = t;
                }
                int before = -1;
                for (int x : small) {
                    if (before >= 0) sum += part(x - before, high, born[before]);
                    before = x;
                }
                for (int x : small) {
                    Integer left = big.lower(x), right = big.higher(x);
                    if (left != null) {
                        if (right != null) sum += part(right - left, high, born[left]);
                        born[left] = (int) high;
                    }
                    if (right != null) born[x] = (int) high;
                    big.add(x);
                }
            }
            ends.set(p, big);  // viz: join
        }
        int before = -1;
        for (int x : ends.get(0)) {
            if (before >= 0) sum += part(x - before, 0, born[before]);
            before = x;
        }
        return sum;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(totalAirtime(in.next()));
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
