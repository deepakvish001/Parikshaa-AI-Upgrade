import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] place, nodeAt, far, tree;
    static int[][] low;

    static int span(int x, int y) {
        if (x == y) return 0;
        if (x > y) { int t = x; x = y; y = t; }
        int k = 31 - Integer.numberOfLeadingZeros(y - x);
        int top = nodeAt[Math.min(low[k][x + 1], low[k][y - (1 << k) + 1])];
        return far[nodeAt[x]] + far[nodeAt[y]] - 2 * far[top];
    }

    static void mark(int x, int delta) {
        for (int i = x + 1; i <= n; i += i & -i) tree[i] += delta;
    }

    static int before(int x) {
        int total = 0;
        for (; x > 0; x &= x - 1) total += tree[x];
        return total;
    }

    static int nth(int k) {
        int pos = 0;
        for (int bit = 1 << 16; bit > 0; bit >>= 1)
            if (pos + bit <= n && tree[pos + bit] < k) {
                pos += bit;
                k -= tree[pos];
            }
        return pos;
    }

    static int extra(int x, int others) {
        if (others == 0) return 0;
        int r = before(x);
        int left = nth(r > 0 ? r : others), right = nth(r < others ? r + 1 : 1);
        return span(left, x) + span(x, right) - span(left, right);
    }

    // parent[i], length[i] describe the line above pole i (i = 2..n). Return {size, start}.
    static int[] longestRun(int count, int[] parent, int[] length, int budget, int[] request) {
        n = count;
        int[] size = new int[n + 1], room = new int[n + 1];
        place = new int[n + 1];
        nodeAt = new int[n];
        nodeAt[0] = 1;
        far = new int[n + 1];
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        low = new int[levels][];
        low[0] = new int[n];
        Arrays.fill(size, 1);
        room[1] = 1;
        for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
        for (int i = 2; i <= n; i++) {
            int p = parent[i];
            far[i] = far[p] + length[i];
            place[i] = room[p];
            room[p] += size[i];
            room[i] = place[i] + 1;
            nodeAt[place[i]] = i;
            low[0][place[i]] = place[p];
        }
        for (int k = 1; k < levels; k++) {
            int width = n - (1 << k) + 1, half = 1 << (k - 1);
            low[k] = new int[width];
            for (int i = 0; i < width; i++) low[k][i] = Math.min(low[k - 1][i], low[k - 1][i + half]);
        }
        tree = new int[n + 1];
        int[] copies = new int[n];
        int present = 0, best = 0, start = 0, first = 0;
        long circle = 0;
        for (int last = 0; last < request.length; last++) {
            int x = place[request[last]];
            if (copies[x] == 0) {
                circle += extra(x, present);
                mark(x, 1);
                present++;
            }
            copies[x]++;
            while (circle > 2L * budget) {
                int y = place[request[first++]];
                if (--copies[y] == 0) {
                    mark(y, -1);
                    present--;
                    circle -= extra(y, present);
                }
            }
            if (last - first + 1 > best) {  // viz: window
                best = last - first + 1;
                start = first + 1;
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int poles = in.nextInt(), m = in.nextInt(), budget = in.nextInt();
        int[] parent = new int[poles + 1], length = new int[poles + 1], request = new int[m];
        for (int i = 2; i <= poles; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= poles; i++) length[i] = in.nextInt();
        for (int j = 0; j < m; j++) request[j] = in.nextInt();
        int[] answer = longestRun(poles, parent, length, budget, request);
        System.out.println(answer[0] + " " + answer[1]);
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
