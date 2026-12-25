import java.io.*;
import java.util.*;

public class Main {
    // Line i has kind[i], the old plan plan[i] and value[i] (x or w, else 0). Return the answers in order.
    static int[] answerCage(int[] kind, int[] plan, long[] value) {
        int q = kind.length, many = 0, asked = 0;
        long[] values = new long[q + 1];
        for (int i = 0; i < q; i++) {
            if (kind[i] <= 2) values[many++] = value[i];
            if (kind[i] == 6) asked++;
        }
        if (many == 0) values[many++] = 1;
        Arrays.sort(values, 0, many);
        int distinct = 1;
        for (int i = 1; i < many; i++) if (values[i] != values[distinct - 1]) values[distinct++] = values[i];
        int last = distinct - 1;
        // the tree of wagons; node 0 is no wagon
        int[] parent = new int[q + 1], jump = new int[q + 1], depth = new int[q + 1], root = new int[q + 1];
        int nodes = 1;
        // the count trees; tree node 0 is empty
        int room = many * 18 + 1, used = 1;
        int[] left = new int[room], right = new int[room], number = new int[room];
        long[] total = new long[room];
        // each plan: its two end nodes and the top node of the path
        int[] front = new int[q + 1], back = new int[q + 1], top = new int[q + 1];
        int plans = 1, done = 0;
        int[] answers = new int[asked];
        for (int i = 0; i < q; i++) {
            int k = kind[i], p = plan[i];
            long x = value[i];
            int f = front[p], b = back[p], t = top[p];
            if (k == 6) {
                int c = root[f], d = root[b], e = root[t], g = root[parent[t]];
                int lo = 0, hi = last;
                long taken = 0;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    int c1 = left[c], d1 = left[d], e1 = left[e], g1 = left[g];
                    long weight = total[c1] + total[d1] - total[e1] - total[g1];
                    if (weight <= x) {
                        x -= weight;
                        taken += number[c1] + number[d1] - number[e1] - number[g1];
                        c = right[c];
                        d = right[d];
                        e = right[e];
                        g = right[g];
                        lo = mid + 1;
                    } else {
                        c = c1;
                        d = d1;
                        e = e1;
                        g = g1;
                        hi = mid;
                    }
                }
                long same = number[c] + number[d] - number[e] - number[g];
                taken += x >= same * values[lo] ? same : 0;
                answers[done++] = (int) taken;  // viz: ask
                continue;
            }
            if (k <= 2) {
                int u = k == 1 ? f : b;
                int node = nodes++;
                parent[node] = u;
                depth[node] = depth[u] + 1;
                int j = jump[u];
                jump[node] = depth[u] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : u;
                int old = root[u], lo = 0, hi = last;
                root[node] = used;
                int spot = Arrays.binarySearch(values, 0, distinct, x);
                while (true) {
                    int fresh = used++;
                    number[fresh] = number[old] + 1;
                    total[fresh] = total[old] + x;
                    if (lo == hi) break;
                    int mid = (lo + hi) / 2;
                    if (spot <= mid) {
                        left[fresh] = used;
                        right[fresh] = right[old];
                        old = left[old];
                        hi = mid;
                    } else {
                        left[fresh] = left[old];
                        right[fresh] = used;
                        old = right[old];
                        lo = mid + 1;
                    }
                }
                if (f == 0) f = b = t = node;
                else if (k == 1) f = node;
                else b = node;
            } else if (k == 5) {
                int swap = f;
                f = b;
                b = swap;
            } else if (f == b) {
                f = b = t = 0;
            } else {
                // `end` loses its wagon, `other` is the far end
                int end = k == 3 ? f : b, other = k == 3 ? b : f;
                if (end == t) {
                    int want = depth[end] + 1;
                    end = other;
                    while (depth[end] > want) end = depth[jump[end]] >= want ? jump[end] : parent[end];
                    t = end;
                } else {
                    end = parent[end];
                }
                if (k == 3) f = end;
                else b = end;
            }
            front[plans] = f;
            back[plans] = b;
            top[plans++] = t;  // viz: plan
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] kind = new int[q], plan = new int[q];
        long[] value = new long[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            plan[i] = in.nextInt();
            if (kind[i] <= 2 || kind[i] == 6) value[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int a : answerCage(kind, plan, value)) out.append(a).append('\n');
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
