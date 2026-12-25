import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, wait;
    static int[] outHead, outNext, outTo;
    static int outCount;
    static void before(int a, int b) {
    outTo[outCount] = b;
    outNext[outCount] = outHead[a];
    outHead[a] = outCount++;
    wait[b]++;
    }

    // Telescopes are 1..n. Return the packing order, or an empty array.
    static int[] packOrder(int n, int[] s, int[] u, int[] v) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        next = new int[2 * n];
        to = new int[2 * n];
        int[] left = new int[n + 1], want = new int[n + 1], leaves = new int[n + 1];
        for (int i = 0; i < n; i++) {
            to[2 * i] = v[i];
            next[2 * i] = head[u[i]];
            head[u[i]] = 2 * i;
            to[2 * i + 1] = u[i];
            next[2 * i + 1] = head[v[i]];
            head[v[i]] = 2 * i + 1;
            left[u[i]]++;
            left[v[i]]++;
        }
        outHead = new int[n + 1];
        Arrays.fill(outHead, -1);
        outNext = new int[n];
        outTo = new int[n];
        outCount = 0;
        wait = new int[n + 1];
        boolean[] gone = new boolean[n + 1];
        int count = 0;
        for (int i = 1; i <= n; i++) {
            want[i] = 1 - s[i - 1];
            if (left[i] == 1) leaves[count++] = i;
        }
        for (int q = 0; q < count; q++) {
            int a = leaves[q];
            gone[a] = true;
            for (int e = head[a]; e >= 0; e = next[e]) {
                int b = to[e];
                if (gone[b]) continue;
                if (want[a] == 1) before(b, a);
                else {
                    before(a, b);
                    want[b] ^= 1;
                }
                if (--left[b] == 1) leaves[count++] = b;  // viz: fix
            }
        }
        int start = 1;
        while (gone[start]) start++;
        int[] loop = new int[n];
        int size = 0;
        loop[size++] = start;
        for (int last = 0, here = start;;) {
            int step = 0;
            for (int e = head[here]; e >= 0; e = next[e])
                if (!gone[to[e]] && to[e] != last) {
                    step = to[e];
                    break;
                }
            if (step == start) break;
            loop[size++] = step;
            last = here;
            here = step;
        }
        boolean allOdd = true;
        for (int k = 0; k < size; k++) allOdd = allOdd && want[loop[k]] == 1;
        if (allOdd) return new int[0];
        int forward = 0;
        int[] turns = new int[size];
        for (int k = 0; k < size; k++) {
            forward ^= want[loop[k]] ^ 1;
            turns[k] = forward;
        }
        if (forward == 1) return new int[0];
        for (int k = 0; k < size; k++) {
            int a = loop[k], b = loop[(k + 1) % size];
            if (turns[k] == 1) before(a, b);  // viz: fix
            else before(b, a);  // viz: fix
        }
        int[] ready = new int[n], order = new int[n];
        int top = 0, done = 0;
        for (int i = 1; i <= n; i++) if (wait[i] == 0) ready[top++] = i;
        while (top > 0) {
            int a = ready[--top];
            order[done++] = a;
            for (int e = outHead[a]; e >= 0; e = outNext[e])
                if (--wait[outTo[e]] == 0) ready[top++] = outTo[e];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n], u = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        for (int i = 0; i < n; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] order = packOrder(n, s, u, v);
        StringBuilder out = new StringBuilder();
        for (int a : order) out.append(a).append(' ');
        System.out.println(order.length == 0 ? "-1" : out.toString().trim());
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
