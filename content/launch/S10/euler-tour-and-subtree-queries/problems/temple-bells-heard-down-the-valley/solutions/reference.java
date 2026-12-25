import java.io.*;
import java.util.*;

public class Main {
    // parent[v], len[v] for v = 2..n and reach[v] for v = 1..n. Return the counts for villages 1..n.
    static int[] bellsHeard(int n, int[] parent, int[] len, long[] reach) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        long[] dist = new long[n + 1];
        int[] order = new int[n];
        order[0] = 1;
        for (int i = 0, size = 1; i < size; i++) {
            for (int c = head[order[i]]; c != 0; c = next[c]) {
                dist[c] = dist[order[i]] + len[c];
                order[size++] = c;
            }
        }
        long[] far = Arrays.copyOfRange(dist, 1, n + 1);
        Arrays.sort(far);
        int[] tree = new int[n + 1], slot = new int[n + 1], answer = new int[n], stack = new int[2 * n + 1];
        int active = 0, top = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            if (v < 0) {
                active--;
                for (int i = slot[-v]; i <= n; i += i & -i) tree[i]--;
                continue;
            }
            if (reach[v] >= 0) {
                slot[v] = below(far, dist[v] + reach[v] + 1);
                active++;
                for (int i = slot[v]; i <= n; i += i & -i) tree[i]++;
                stack[top++] = -v;
            }
            int shortOnes = 0;
            for (int i = below(far, dist[v]); i > 0; i &= i - 1) shortOnes += tree[i];
            answer[v - 1] = active - shortOnes;  // viz: hear
            for (int c = head[v]; c != 0; c = next[c]) stack[top++] = c;
        }
        return answer;
    }

    static int below(long[] sorted, long value) {
        int low = 0, high = sorted.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (sorted[mid] < value) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], len = new int[n + 1];
        long[] reach = new long[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        for (int v = 2; v <= n; v++) len[v] = in.nextInt();
        for (int v = 1; v <= n; v++) reach[v] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int a : bellsHeard(n, parent, len, reach)) out.append(a).append(' ');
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
