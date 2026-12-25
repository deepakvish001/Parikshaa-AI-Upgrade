import java.io.*;
import java.util.*;

public class Main {
    static int width = 1;
    static int[] low, many, add;

    static void pull(int node) {
        int a = low[2 * node], b = low[2 * node + 1];
        low[node] = Math.min(a, b) + add[node];
        many[node] = (a <= b ? many[2 * node] : 0) + (b <= a ? many[2 * node + 1] : 0);
    }

    static void bump(int node, int delta) {
        low[node] += delta;
        add[node] += delta;
    }

    static void change(int left, int right, int delta) {
        for (int l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
            if ((l & 1) == 1) bump(l++, delta);
            if ((r & 1) == 1) bump(--r, delta);
        }
        for (int node = (left + width) >> 1; node > 0; node >>= 1) pull(node);
        for (int node = (right + width) >> 1; node > 0; node >>= 1) pull(node);
    }

    static int ask(int left, int right) {
        int best = Integer.MAX_VALUE, total = 0;
        int[] parts = new int[64];
        int size = 0;
        for (int l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
            if ((l & 1) == 1) parts[size++] = l++;
            if ((r & 1) == 1) parts[size++] = --r;
        }
        for (int i = 0; i < size; i++) {
            int node = parts[i];
            int value = low[node];
            for (int up = node >> 1; up > 0; up >>= 1) value += add[up];
            if (value < best) {
                best = value;
                total = many[node];
            } else if (value == best) {
                total += many[node];
            }
        }
        return total;
    }

    // parent[i] is the parent of junction i (i = 2..n); events[j] = {t, v}. Return the answers of t = 2.
    static List<Integer> sharedHub(int n, int[] parent, int[][] events) {
        int[] size = new int[n + 1], first = new int[n + 1], nextFree = new int[n + 1];
        Arrays.fill(size, 1);
        Arrays.fill(nextFree, 1);
        for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
        for (int i = 2; i <= n; i++) {
            first[i] = nextFree[parent[i]];
            nextFree[parent[i]] += size[i];
            nextFree[i] = first[i] + 1;
        }
        while (width < n) width *= 2;
        low = new int[2 * width];
        many = new int[2 * width];
        add = new int[2 * width];
        Arrays.fill(low, n + 1);
        Arrays.fill(many, 1);
        for (int x = 0; x < n; x++) low[width + x] = 0;
        for (int node = width - 1; node > 0; node--) pull(node);
        boolean[] opened = new boolean[n + 1];
        List<Integer> answers = new ArrayList<>();
        for (int[] event : events) {
            int v = event[1];
            int left = first[v], right = first[v] + size[v] - 1;
            if (event[0] == 1) {
                opened[v] = !opened[v];
                change(left, right, opened[v] ? 1 : -1);  // viz: flip
            } else {
                answers.add(ask(left, right));  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] events = new int[q][2];
        for (int i = 0; i < q; i++) {
            events[i][0] = in.nextInt();
            events[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : sharedHub(n, parent, events)) out.append(answer).append('\n');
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
