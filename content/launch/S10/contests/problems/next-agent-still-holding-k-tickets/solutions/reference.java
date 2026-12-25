import java.io.*;
import java.util.*;

public class Main {
    static int size = 1;
    static long[] top, add, low;

    static void apply(int node, long a, long b) {
        top[node] = Math.max(top[node] + a, b);
        add[node] += a;
        low[node] = Math.max(low[node] + a, b);
    }

    static void push(int node) {
        if (add[node] != 0 || low[node] != 0) {
            apply(2 * node, add[node], low[node]);
            apply(2 * node + 1, add[node], low[node]);
            add[node] = 0;
            low[node] = 0;
        }
    }

    static void change(int node, int first, int last, int l, int r, long a) {
        if (r < first || last < l) return;
        if (l <= first && last <= r) {
            apply(node, a, 0);
            return;
        }
        push(node);
        int mid = (first + last) / 2;
        change(2 * node, first, mid, l, r, a);
        change(2 * node + 1, mid + 1, last, l, r, a);
        top[node] = Math.max(top[2 * node], top[2 * node + 1]);
    }

    static int search(int node, int first, int last, int p, long k) {
        if (last < p || top[node] < k) return -1;
        if (first == last) return first;
        push(node);
        int mid = (first + last) / 2;
        int found = search(2 * node, first, mid, p, k);
        return found >= 0 ? found : search(2 * node + 1, mid + 1, last, p, k);
    }

    // events[i] is {1 or 2, l, r, v} or {3, p, k}. Return the answers of type 3, in order.
    static List<Integer> nextLoaded(int[] tickets, long[][] events) {
        int n = tickets.length;
        while (size < n) size *= 2;
        top = new long[2 * size];
        add = new long[2 * size];
        low = new long[2 * size];
        Arrays.fill(top, -1);
        for (int i = 0; i < n; i++) top[size + i] = tickets[i];
        for (int node = size - 1; node > 0; node--) top[node] = Math.max(top[2 * node], top[2 * node + 1]);
        List<Integer> answers = new ArrayList<>();
        for (long[] e : events) {
            if (e[0] == 3) {
                int found = search(1, 1, size, (int) e[1], e[2]);
                answers.add(found <= n ? found : -1);
            } else {
                change(1, 1, size, (int) e[1], (int) e[2], e[0] == 1 ? e[3] : -e[3]);
            }
            long topNow = top[1];  // viz: event
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] tickets = new int[n];
        for (int i = 0; i < n; i++) tickets[i] = in.nextInt();
        long[][] events = new long[q][];
        for (int i = 0; i < q; i++) {
            int kind = in.nextInt();
            if (kind == 3) events[i] = new long[] {kind, in.nextInt(), in.nextLong()};
            else events[i] = new long[] {kind, in.nextInt(), in.nextInt(), in.nextLong()};
        }
        StringBuilder out = new StringBuilder();
        for (int answer : nextLoaded(tickets, events)) out.append(answer).append('\n');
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
