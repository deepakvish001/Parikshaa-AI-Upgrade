import java.io.*;
import java.util.*;

public class Main {
    // to[i] for i = 1..n. Return {pairs that collide, sum of their collision minutes}.
    static long[] collisionSums(int n, int[] to) {
        int[] waiting = new int[n + 1], height = new int[n + 1], heavy = new int[n + 1], order = new int[n];
        int[] firstChild = new int[n + 1], nextChild = new int[n + 1];
        int size = 0;
        for (int i = 1; i <= n; i++) waiting[to[i]]++;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int head = 0; head < size; head++) {
            int v = order[head], w = to[v];
            nextChild[v] = firstChild[w];
            firstChild[w] = v;
            if (heavy[w] == 0 || height[v] + 1 > height[w]) {
                height[w] = height[v] + 1;
                heavy[w] = v;
            }
            if (--waiting[w] == 0) order[size++] = w;
        }
        int[] loopLen = new int[n + 1], place = new int[n + 1], base = new int[n + 1], loopNodes = new int[n];
        int classes = 0, loops = 0;
        for (int s = 1; s <= n; s++) {
            if (waiting[s] == 0 || loopLen[s] > 0) continue;
            int len = 1;
            for (int x = to[s]; x != s; x = to[x]) len++;
            int x = s;
            for (int i = 0; i < len; i++, x = to[x]) {
                loopLen[x] = len;
                place[x] = i;
                base[x] = classes;
                loopNodes[loops++] = x;
            }
            classes += len;
        }
        int[] depth = new int[n + 1], root = new int[n + 1];
        boolean[] outside = new boolean[n + 1];
        for (int i = 0; i < loops; i++) root[loopNodes[i]] = loopNodes[i];
        for (int i = size - 1; i >= 0; i--) {
            int v = order[i];
            outside[v] = true;
            depth[v] = depth[to[v]] + 1;
            root[v] = root[to[v]];
        }
        int[] start = new int[n + 2], byDepth = new int[n];
        for (int v = 1; v <= n; v++) start[depth[v] + 1]++;
        for (int d = 0; d <= n; d++) start[d + 1] += start[d];
        for (int v = 1; v <= n; v++) byDepth[start[depth[v]]++] = v;
        int[] seen = new int[classes];
        long pairs = 0;
        long total = 0;
        for (int v : byDepth) {
            int r = root[v];
            int c = base[r] + Math.floorMod(place[r] - depth[v], loopLen[r]);
            pairs += seen[c];
            total += (long) depth[v] * seen[c];  // viz: pair
            seen[c]++;
        }
        int[] tin = new int[n + 1], stack = new int[n + 1];
        int top = 0, timer = 0;
        for (int i = 0; i < loops; i++)
            for (int c = firstChild[loopNodes[i]]; c != 0; c = nextChild[c])
                if (outside[c]) stack[top++] = c;
        while (top > 0) {
            int v = stack[--top];
            tin[v] = timer++;
            for (int c = firstChild[v]; c != 0; c = nextChild[c])
                if (c != heavy[v]) stack[top++] = c;
            if (heavy[v] != 0) stack[top++] = heavy[v];
        }
        int[] count = new int[timer + 1];
        long[] same = new long[n + 1];
        for (int k = 0; k < size; k++) {
            int u = order[k], at = tin[u];
            count[at] = 1;
            for (int c = firstChild[u]; c != 0; c = nextChild[c]) {
                if (c == heavy[u]) continue;
                int other = tin[c];
                for (int i = 0; i <= height[c]; i++) {
                    long a = count[at + 1 + i], b = count[other + i];
                    same[u] += a * b;
                    count[at + 1 + i] = (int) (a + b);
                }
            }
            total -= same[u];
            same[to[u]] += same[u];
        }
        return new long[] {pairs, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        long[] answer = collisionSums(n, to);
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
