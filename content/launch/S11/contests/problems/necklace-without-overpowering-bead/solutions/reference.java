import java.io.*;
import java.util.*;

public class Main {
    static long pairsOf(long[][] items, int count, int middle) {
        Arrays.sort(items, 0, count, (x, y) -> Long.compare(x[0], y[0]));
        long[] sums = new long[count];
        for (int i = 0; i < count; i++) sums[i] = items[i][1];
        Arrays.sort(sums);
        int[] tree = new int[count + 1];
        long found = 0;
        for (int k = 0; k < count; k++) {
            long least = 2 * items[k][0] + middle - items[k][1] + 1;
            int smaller = 0;
            for (int i = below(sums, least); i > 0; i &= i - 1) smaller += tree[i];
            found += k - smaller;
            for (int i = below(sums, items[k][1]) + 1; i <= count; i += i & -i) tree[i]++;
        }
        return found;
    }
    
    static int below(long[] sums, long value) {
        int low = 0, high = sums.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (sums[mid] < value) low = mid + 1;
            else high = mid;
        }
        return low;
    }
    // w[i] is the weight of bead i + 1; link i joins from[i] and to[i]. Return the count.
    static long balancedPaths(int n, int[] w, int[] from, int[] to) {
        int[] head = new int[n + 1], next = new int[2 * n], end = new int[2 * n];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            end[edges] = to[i];
            next[edges] = head[from[i]];
            head[from[i]] = edges++;
            end[edges] = from[i];
            next[edges] = head[to[i]];
            head[to[i]] = edges++;
        }
        boolean[] removed = new boolean[n + 1];
        int[] parent = new int[n + 1], size = new int[n + 1], order = new int[n], todo = new int[n + 1], most = new int[n + 1];
        long[] total = new long[n + 1];
        long answer = 0;
        int waiting = 0;
        todo[waiting++] = 1;
        while (waiting > 0) {
            int start = todo[--waiting];
            parent[start] = 0;
            int count = 1;
            order[0] = start;
            for (int i = 0; i < count; i++) {
                int v = order[i];
                for (int e = head[v]; e >= 0; e = next[e]) {
                    int x = end[e];
                    if (x != parent[v] && !removed[x]) {
                        parent[x] = v;
                        order[count++] = x;
                    }
                }
            }
            for (int i = 0; i < count; i++) size[order[i]] = 1;
            int middle = 0;
            for (int i = count - 1; i >= 0; i--) {
                int v = order[i];
                if (middle == 0 && 2 * size[v] >= count) middle = v;
                if (parent[v] != 0) size[parent[v]] += size[v];
            }
            removed[middle] = true;
            int own = w[middle - 1];
            long[][] everything = new long[count][];
            int all = 0;
            everything[all++] = new long[] {own, own};
            for (int f = head[middle]; f >= 0; f = next[f]) {
                int first = end[f];
                if (removed[first]) continue;
                parent[first] = middle;
                most[first] = Math.max(own, w[first - 1]);
                total[first] = (long) own + w[first - 1];
                int length = 1;
                order[0] = first;
                for (int i = 0; i < length; i++) {
                    int v = order[i];
                    for (int e = head[v]; e >= 0; e = next[e]) {
                        int x = end[e];
                        if (x != parent[v] && !removed[x]) {
                            parent[x] = v;
                            most[x] = Math.max(most[v], w[x - 1]);
                            total[x] = total[v] + w[x - 1];
                            order[length++] = x;
                        }
                    }
                }
                long[][] items = new long[length][];
                for (int i = 0; i < length; i++) {
                    items[i] = new long[] {most[order[i]], total[order[i]]};
                    everything[all++] = items[i];
                }
                answer -= pairsOf(items, length, own);
                todo[waiting++] = first;
            }
            answer += pairsOf(everything, all, own);  // viz: middle
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[] from = new int[n - 1];
        int[] to = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(balancedPaths(n, w, from, to));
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
