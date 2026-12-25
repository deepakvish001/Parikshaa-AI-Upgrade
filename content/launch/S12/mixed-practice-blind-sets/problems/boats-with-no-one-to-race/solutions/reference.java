import java.io.*;
import java.util.*;

public class Main {
    static void addAt(int[] tree, int at, int x) {
        for (at++; at < tree.length; at += at & -at) tree[at] += x;
    }

    static int firstAtLeast(int[] values, int len, int value) {
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int[] nearestPartner(int[] a, int[] values, int len, int D, boolean forward) {
        int n = a.length, size = 1;
        while (size < len) size *= 2;
        int[] tree = new int[2 * size], out = new int[n];
        Arrays.fill(tree, -1);
        for (int step = 0; step < n; step++) {
            int i = forward ? step : n - 1 - step;
            int lo = size + firstAtLeast(values, len, a[i] - D), hi = size + firstAtLeast(values, len, a[i] + D + 1);
            int best = -1;
            for (; lo < hi; lo >>= 1, hi >>= 1) {
                if ((lo & 1) == 1) best = Math.max(best, tree[lo++]);
                if ((hi & 1) == 1) best = Math.max(best, tree[--hi]);
            }
            out[i] = best;
            for (int node = size + firstAtLeast(values, len, a[i]); node > 0; node >>= 1) tree[node] = step;
        }
        return out;
    }

    // Race j is the entries from[j] to to[j], 1-based. Return the number that sits out each race.
    static int[] sitOut(int D, int[] lengths, int[] from, int[] to) {
        int n = lengths.length, q = from.length, len = 0;
        int[] values = lengths.clone();
        Arrays.sort(values);
        for (int i = 0; i < n; i++)
            if (len == 0 || values[len - 1] != values[i]) values[len++] = values[i];
        int[] left = nearestPartner(lengths, values, len, D, true);
        int[] right = nearestPartner(lengths, values, len, D, false);
        for (int i = 0; i < n; i++) right[i] = right[i] < 0 ? n : n - 1 - right[i];
        int[] enterHead = new int[n], enterNext = new int[n], askHead = new int[n], askNext = new int[q];
        Arrays.fill(enterHead, -1);
        Arrays.fill(askHead, -1);
        for (int i = 0; i < n; i++)
            if (left[i] + 1 < n) {
                enterNext[i] = enterHead[left[i] + 1];
                enterHead[left[i] + 1] = i;
            }
        for (int j = 0; j < q; j++) {
            askNext[j] = askHead[from[j] - 1];
            askHead[from[j] - 1] = j;
        }
        int[] own = new int[n + 1], partner = new int[n + 1], answers = new int[q];
        for (int l = 0; l < n; l++) {
            for (int i = enterHead[l]; i >= 0; i = enterNext[i]) {
                addAt(own, i, 1);  // viz: on
                if (right[i] < n) addAt(partner, right[i], 1);
            }
            if (l > 0 && left[l - 1] < l - 1) {
                addAt(own, l - 1, -1);
                if (right[l - 1] < n) addAt(partner, right[l - 1], -1);
            }
            for (int j = askHead[l]; j >= 0; j = askNext[j]) {
                int total = 0;
                for (int at = to[j]; at > 0; at &= at - 1) total += own[at] - partner[at];
                answers[j] = total;  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), D = in.nextInt();
        int[] lengths = new int[n];
        for (int i = 0; i < n; i++) lengths[i] = in.nextInt();
        int[] from = new int[q], to = new int[q];
        for (int j = 0; j < q; j++) {
            from[j] = in.nextInt();
            to[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : sitOut(D, lengths, from, to)) out.append(answer).append('\n');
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
