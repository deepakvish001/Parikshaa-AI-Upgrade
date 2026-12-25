import java.io.*;
import java.util.*;

public class Main {
    static void sweep(int[] values, int[] head, int[] next, int[] xs, long[] out) {
        int n = values.length;
        int[] keys = Arrays.stream(values).sorted().distinct().toArray();
        int size = keys.length;
        long[] cnt = new long[size + 1], tot = new long[size + 1];
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        long best = 0;
        for (int i = 0; i < n; i++) {
            int v = values[i];
            for (int plan = head[i]; plan >= 0; plan = next[plan]) {
                int x = xs[plan];
                int found = Arrays.binarySearch(keys, x);
                int upto = found >= 0 ? found + 1 : -found - 1;
                long above = 0, weight = 0;
                for (int at = size - upto; at > 0; at &= at - 1) {
                    above += cnt[at];
                    weight += tot[at];
                }
                out[plan] += best + weight - above * x;  // viz: read
            }
            heap.add(v);
            change(keys, cnt, tot, v, 1);
            int top = heap.poll();  // viz: trim
            change(keys, cnt, tot, top, -1);
            best += top - v;
            if (i + 1 < n) {
                heap.add(v);
                change(keys, cnt, tot, v, 1);
            }
        }
    }

    static void change(int[] keys, long[] cnt, long[] tot, int value, int sign) {
        int size = keys.length;
        for (int at = size - Arrays.binarySearch(keys, value); at <= size; at += at & -at) {
            cnt[at] += sign;
            tot[at] += (long) sign * value;
        }
    }

    static long[] pinnedCosts(int[] h, int[] ks, int[] xs) {
        int n = h.length, q = ks.length;
        long[] out = new long[q];
        int[] head = new int[n], next = new int[q], head2 = new int[n], next2 = new int[q], minus = new int[q];
        Arrays.fill(head, -1);
        Arrays.fill(head2, -1);
        for (int j = 0; j < q; j++) {
            int a = ks[j] - 1, b = n - ks[j];
            next[j] = head[a];
            head[a] = j;
            next2[j] = head2[b];
            head2[b] = j;
            minus[j] = -xs[j];
            out[j] = Math.abs(h[a] - xs[j]);
        }
        sweep(h, head, next, xs, out);
        int[] mirrored = new int[n];
        for (int i = 0; i < n; i++) mirrored[i] = -h[n - 1 - i];
        sweep(mirrored, head2, next2, minus, out);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n], ks = new int[q], xs = new int[q];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int j = 0; j < q; j++) {
            ks[j] = in.nextInt();
            xs[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long answer : pinnedCosts(h, ks, xs)) text.append(answer).append('\n');
        System.out.print(text);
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
