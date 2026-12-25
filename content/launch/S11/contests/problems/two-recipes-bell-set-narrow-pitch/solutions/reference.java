import java.io.*;
import java.util.*;

public class Main {
    static int[] value, numberOf, lowOf, groupOf, stk;
    static int[][] after;
    static int ticks, groups, top;

    static boolean allowed(int v, int low, int high) {
        return value[v] >= low && value[v] <= high;
    }

    static void step(int v, int u, int low, int high) {
        if (numberOf[u] == 0) {
            visit(u, low, high);
            lowOf[v] = Math.min(lowOf[v], lowOf[u]);
        } else if (groupOf[u] == 0) {
            lowOf[v] = Math.min(lowOf[v], numberOf[u]);
        }
    }

    static void visit(int v, int low, int high) {
        numberOf[v] = lowOf[v] = ++ticks;
        stk[top++] = v;
        for (int u : after[v]) step(v, u, low, high);
        if (!allowed(v, low, high)) step(v, v ^ 1, low, high);
        if (lowOf[v] == numberOf[v]) {
            groups++;
            int u;
            do {
                u = stk[--top];
                groupOf[u] = groups;
            } while (u != v);
        }
    }

    static boolean works(int low, int high) {
        int size = value.length;
        for (int v = 0; v < size; v += 2)
            if (!allowed(v, low, high) && !allowed(v + 1, low, high)) return false;
        Arrays.fill(numberOf, 0);
        Arrays.fill(groupOf, 0);
        ticks = groups = top = 0;
        for (int v = 0; v < size; v++)
            if (numberOf[v] == 0) visit(v, low, high);
        for (int v = 0; v < size; v += 2)
            if (groupOf[v] == groupOf[v + 1]) return false;
        return true;
    }

    // Each rule is {i, s, j, t} with bells from 1 and recipes 1 or 2. Return the smallest spread or -1.
    static int narrowestSet(int[] x, int[] y, int[][] rules) {
        int n = x.length, size = 2 * n;
        value = new int[size];
        for (int i = 0; i < n; i++) {
            value[2 * i] = x[i];
            value[2 * i + 1] = y[i];
        }
        int[] degree = new int[size];
        for (int[] r : rules) {
            degree[2 * (r[0] - 1) + r[1] - 1]++;
            degree[2 * (r[2] - 1) + r[3] - 1]++;
        }
        after = new int[size][];
        for (int v = 0; v < size; v++) after[v] = new int[degree[v]];
        for (int[] r : rules) {
            int a = 2 * (r[0] - 1) + r[1] - 1, b = 2 * (r[2] - 1) + r[3] - 1;
            after[a][--degree[a]] = b ^ 1;
            after[b][--degree[b]] = a ^ 1;
        }
        numberOf = new int[size];
        lowOf = new int[size];
        groupOf = new int[size];
        stk = new int[size];
        int[] pitches = Arrays.stream(value).sorted().distinct().toArray();
        int total = pitches.length, best = -1, high = 0;
        for (int low = 0; low < total; low++) {
            high = Math.max(high, low);
            while (high < total && !works(pitches[low], pitches[high]))
            high++;  // viz: grow
            if (high == total) break;
            int spread = pitches[high] - pitches[low];
            if (best < 0 || spread < best) best = spread;  // viz: keep
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        int[][] rules = new int[m][4];
        for (int r = 0; r < m; r++)
            for (int k = 0; k < 4; k++) rules[r][k] = in.nextInt();
        System.out.println(narrowestSet(x, y, rules));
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
