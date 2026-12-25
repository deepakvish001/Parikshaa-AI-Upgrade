import java.io.*;
import java.util.*;

public class Main {
    static int[] left, right, head, tail, inner;
    static int used = 1, width = 1, runNow = 0, totalNow = 0;

    static int node(int a, int b, int front, int back, int tents) {
        left[used] = a;
        right[used] = b;
        head[used] = front;
        tail[used] = back;
        inner[used] = tents;
        return used++;
    }

    static int build(int low, int high) {
        if (low == high) return node(0, 0, 0, 0, 0);
        int mid = (low + high) / 2;
        int a = build(low, mid);
        int b = build(mid + 1, high);
        return node(a, b, 0, 0, 0);
    }

    static int put(int old, int low, int high, int at) {
        if (low == high) return node(0, 0, 1, 1, 0);
        int mid = (low + high) / 2, a = left[old], b = right[old];
        if (at <= mid) a = put(a, low, mid, at);
        else b = put(b, mid + 1, high, at);
        int sizeA = mid - low + 1, sizeB = high - mid;
        int tents = inner[a] + inner[b];
        if (head[a] < sizeA && head[b] < sizeB) tents += (tail[a] + head[b]) / width;
        return node(a, b, head[a] == sizeA ? sizeA + head[b] : head[a], tail[b] == sizeB ? sizeB + tail[a] : tail[b], tents);
    }

    static void walk(int x, int low, int high, int l, int r) {
        if (r < low || high < l) return;
        if (l <= low && high <= r) {
            int size = high - low + 1;
            if (head[x] == size) runNow += size;
            else {
                totalNow += (runNow + head[x]) / width + inner[x];
                runNow = tail[x];
            }
            return;
        }
        int mid = (low + high) / 2;
        walk(left[x], low, mid, l, r);
        walk(right[x], mid + 1, high, l, r);
    }

    static int[] highestMarks(int[] height, int w, int[][] queries) {
        int n = height.length;
        width = w;
        int cap = 2 * n + 20 * n + 5;
        left = new int[cap];
        right = new int[cap];
        head = new int[cap];
        tail = new int[cap];
        inner = new int[cap];
        int root = build(0, n - 1);
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (1000000000L - height[i]) * 100000L + i;
        Arrays.sort(order);
        int[] levels = new int[n], roots = new int[n];
        int count = 0;
        for (int c = 0; c < n; c++) {
            int i = (int) (order[c] % 100000L);
            root = put(root, 0, n - 1, i);  // viz: add
            if (c + 1 == n || height[(int) (order[c + 1] % 100000L)] != height[i]) {
                levels[count] = height[i];
                roots[count++] = root;
            }
        }
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0], r = queries[j][1], k = queries[j][2];
            if ((long) k * w > r - l + 1) {
                answers[j] = -1;
                continue;
            }
            int first = 0, last = count - 1;
            while (first < last) {
                int mid = (first + last) / 2;
                runNow = 0;
                totalNow = 0;
                walk(roots[mid], 0, n - 1, l - 1, r - 1);
                if (totalNow + runNow / w >= k) last = mid;
                else first = mid + 1;
            }
            answers[j] = levels[first];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : highestMarks(height, w, queries)) out.append(x).append('\n');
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
