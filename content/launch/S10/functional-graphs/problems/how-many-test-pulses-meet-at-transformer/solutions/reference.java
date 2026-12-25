import java.io.*;
import java.util.*;

public class Main {
    // first index in list[from, end) whose value is at least x
    static int firstAtLeast(int[] list, int from, int end, long x) {
        while (from < end) {
            int mid = (from + end) >>> 1;
            if (list[mid] < x) from = mid + 1;
            else end = mid;
        }
        return from;
    }

    // to[i] for i = 1..n; question j is (vs[j], ks[j]). Return all the answers.
    static int[] countPulses(int n, int[] to, int[] vs, long[] ks) {
        int[] waiting = new int[n + 1];
        int[] order = new int[n];
        int size = 0;
        for (int i = 1; i <= n; i++) waiting[to[i]]++;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int head = 0; head < size; head++) {
            int w = to[order[head]];
            if (--waiting[w] == 0) order[size++] = w;
        }
        int[] loopLen = new int[n + 1], place = new int[n + 1], base = new int[n + 1];
        int[] stack = new int[n + 1];
        int top = 0, classes = 0;
        for (int s = 1; s <= n; s++) {
            if (waiting[s] == 0 || loopLen[s] > 0) continue;
            int len = 1;
            for (int x = to[s]; x != s; x = to[x]) len++;
            int x = s;
            for (int i = 0; i < len; i++, x = to[x]) {
                loopLen[x] = len;
                place[x] = i;
                base[x] = classes;
                stack[top++] = x;
            }
            classes += len;
        }
        int[] depth = new int[n + 1], root = new int[n + 1], sub = new int[n + 1], tin = new int[n + 1];
        int[] firstChild = new int[n + 1], nextChild = new int[n + 1];
        Arrays.fill(sub, 1);
        for (int i = 0; i < size; i++) {
            int v = order[i];
            sub[to[v]] += sub[v];
            nextChild[v] = firstChild[to[v]];
            firstChild[to[v]] = v;
        }
        for (int i = 0; i < top; i++) root[stack[i]] = stack[i];
        for (int i = size - 1; i >= 0; i--) {
            int v = order[i], w = to[v];
            depth[v] = depth[w] + 1;  // viz: depth
            root[v] = root[w];
        }
        int[] seq = new int[n];
        int timer = 0;
        while (top > 0) {
            int v = stack[--top];
            tin[v] = timer;
            seq[timer++] = v;
            for (int c = firstChild[v]; c != 0; c = nextChild[c]) stack[top++] = c;
        }
        int[] levelStart = new int[n + 2];
        for (int v = 1; v <= n; v++) levelStart[depth[v] + 1]++;
        for (int d = 0; d <= n; d++) levelStart[d + 1] += levelStart[d];
        int[] fill = Arrays.copyOf(levelStart, n + 2);
        int[] levelTin = new int[n], levelNode = new int[n];
        for (int t = 0; t < n; t++) {
            int at = fill[depth[seq[t]]]++;
            levelTin[at] = t;
            levelNode[at] = seq[t];
        }
        int[] cls = new int[n + 1];
        int[] groupStart = new int[classes + 1];
        for (int v = 1; v <= n; v++) {
            int r = root[v];
            cls[v] = base[r] + Math.floorMod(place[r] - depth[v], loopLen[r]);
            groupStart[cls[v] + 1]++;
        }
        for (int c = 0; c < classes; c++) groupStart[c + 1] += groupStart[c];
        int[] put = Arrays.copyOf(groupStart, classes + 1);
        int[] group = new int[n];
        for (int i = 0; i < n; i++) {
            int v = levelNode[i];
            group[put[cls[v]]++] = depth[v];
        }
        int[] answer = new int[vs.length];
        for (int j = 0; j < vs.length; j++) {
            int v = vs[j];
            long k = ks[j];
            if (loopLen[v] > 0) {
                int c = base[v] + (int) Math.floorMod(place[v] - k, (long) loopLen[v]);
                answer[j] = firstAtLeast(group, groupStart[c], groupStart[c + 1], k + 1) - groupStart[c];
            } else if (depth[v] + k < n) {
                int d = (int) (depth[v] + k);
                int low = firstAtLeast(levelTin, levelStart[d], levelStart[d + 1], tin[v]);
                answer[j] = firstAtLeast(levelTin, levelStart[d], levelStart[d + 1], tin[v] + sub[v]) - low;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        int[] vs = new int[q];
        long[] ks = new long[q];
        for (int j = 0; j < q; j++) {
            vs[j] = in.nextInt();
            ks[j] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int x : countPulses(n, to, vs, ks)) out.append(x).append('\n');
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
