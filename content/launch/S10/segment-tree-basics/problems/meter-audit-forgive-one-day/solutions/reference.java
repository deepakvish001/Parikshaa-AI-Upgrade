import java.io.*;
import java.util.*;

public class Main {
    static final class Part {
        long total, smallest, start, end, inside, start1, end1, inside1;
        long largest = -1000000000000000000L;
    }

    static Part leafPart(long x) {
        Part c = new Part();
        long k = Math.max(x, 0);
        c.total = x;
        c.smallest = Math.min(x, 0);
        c.start = c.end = c.inside = c.start1 = c.end1 = c.inside1 = k;
        c.largest = x;
        return c;
    }

    static long top(long a, long b, long d) {
        return Math.max(a, Math.max(b, d));
    }

    static Part join(Part a, Part b) {
        Part c = new Part();
        c.total = a.total + b.total;
        c.smallest = Math.min(a.smallest, b.smallest);
        c.start = Math.max(a.start, a.total + b.start);
        c.end = Math.max(b.end, b.total + a.end);
        c.inside = top(a.inside, b.inside, a.end + b.start);
        c.start1 = top(a.start1, a.total + b.start1, a.total - a.smallest + b.start);
        c.end1 = top(b.end1, b.total + a.end1, b.total - b.smallest + a.end);
        c.inside1 = Math.max(top(a.inside1, b.inside1, a.end1 + b.start), a.end + b.start1);
        c.largest = Math.max(a.largest, b.largest);
        return c;
    }

    // events[i] = {type, a, b}. Return the answers of type 2.
    static List<Long> bestStretch(int[] v, int[][] events) {
        int n = v.length, size = 1;
        while (size < n) size *= 2;
        Part[] tree = new Part[2 * size];
        for (int k = 0; k < 2 * size; k++) tree[k] = new Part();
        for (int i = 0; i < n; i++) tree[size + i] = leafPart(v[i]);
        for (int k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
        List<Long> answers = new ArrayList<>();
        int[] left = new int[64], right = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int k = size + e[1] - 1;
                tree[k] = leafPart(e[2]);
                for (k /= 2; k > 0; k /= 2) tree[k] = join(tree[2 * k], tree[2 * k + 1]);  // viz: pull
                continue;
            }
            int a = 0, b = 0;
            for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) left[a++] = lo++;
                if ((hi & 1) == 1) right[b++] = --hi;
            }
            while (b > 0) left[a++] = right[--b];
            Part acc = new Part();
            for (int k = 0; k < a; k++) {
                acc = join(acc, tree[left[k]]);  // viz: join
            }
            answers.add(acc.largest > 0 ? acc.inside1 : acc.largest);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long a : bestStretch(v, events)) sb.append(a).append('\n');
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
