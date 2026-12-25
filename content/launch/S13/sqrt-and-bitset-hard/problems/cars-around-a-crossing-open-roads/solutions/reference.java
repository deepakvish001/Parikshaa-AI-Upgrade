import java.io.*;
import java.util.*;

public class Main {
    static final int LIMIT = 400;
    static int[][] near, hubs, ways;
    static int[] degree, hubCount, code;
    static int busy;

    static int[] line(int v) {
        if (ways[v] == null) ways[v] = new int[busy];
        return ways[v];
    }

    // the road between a and the quiet crossing b counts now (+1) or no more (-1)
    static void meet(int a, int b, int sign) {
        if (hubCount[b] == 0) return;
        int[] mine = line(a);
        for (int k = 0; k < hubCount[b]; k++) mine[code[hubs[b][k]]] += sign;
        if (code[a] < 0) return;
        for (int k = 0; k < degree[b]; k++) {
            int v = near[b][k];
            if (v != a) line(v)[code[a]] += sign;
        }
    }

    static int drop(int[] list, int size, int x) {
        int k = 0;
        while (list[k] != x) k++;
        list[k] = list[size - 1];
        return size - 1;
    }

    // roads[i] is road i (index 0 is not used); an event is {1, v, x}, {2, u, 0} or {3, i, 0}.
    static List<Long> carsAround(int n, int[][] roads, int[][] events) {
        degree = new int[n + 1];
        hubCount = new int[n + 1];
        code = new int[n + 1];
        near = new int[n + 1][];
        hubs = new int[n + 1][];
        ways = new int[n + 1][];
        busy = 0;
        for (int i = 1; i < roads.length; i++) {
            degree[roads[i][0]]++;
            degree[roads[i][1]]++;
        }
        for (int v = 1; v <= n; v++) {
            near[v] = new int[degree[v]];
            code[v] = degree[v] > LIMIT ? busy++ : -1;
            degree[v] = 0;
        }
        for (int i = 1; i < roads.length; i++) {
            int a = roads[i][0], b = roads[i][1];
            near[a][degree[a]++] = b;
            near[b][degree[b]++] = a;
            if (code[a] >= 0) hubCount[b]++;
            if (code[b] >= 0) hubCount[a]++;
        }
        for (int v = 1; v <= n; v++) {
            hubs[v] = new int[hubCount[v]];
            int k = 0;
            for (int w : near[v]) {
                if (code[w] >= 0) hubs[v][k++] = w;
            }
        }
        for (int b = 1; b <= n; b++) {
            if (code[b] >= 0 || hubCount[b] == 0) continue;
            for (int v : near[b]) {
                int[] mine = line(v);
                for (int w : hubs[b]) mine[code[w]]++;
            }
        }
        long[] cars = new long[n + 1], sent = new long[busy], held = new long[busy];
        boolean[] closed = new boolean[roads.length];
        List<Long> answers = new ArrayList<>();
        for (int[] event : events) {
            int what = event[0], v = event[1], x = event[2];
            if (what < 3) {
                int[] list = code[v] < 0 ? near[v] : hubs[v];
                int size = code[v] < 0 ? degree[v] : hubCount[v];
                if (what == 1) {
                    if (code[v] >= 0) sent[code[v]] += x;
                    else if (ways[v] != null) {
                        for (int h = 0; h < busy; h++) held[h] += (long) x * ways[v][h];
                    }
                    for (int k = 0; k < size; k++) {
                        cars[list[k]] += x;  // viz: send
                    }
                } else {
                    long total = code[v] >= 0 ? held[code[v]] : 0;
                    if (ways[v] != null) {
                        for (int h = 0; h < busy; h++) total += sent[h] * ways[v][h];
                    }
                    for (int k = 0; k < size; k++) {
                        total += cars[list[k]];  // viz: ask
                    }
                    answers.add(total);
                }
                continue;
            }
            for (int side = 0; side < 2 && !closed[v]; side++) {
                int a = roads[v][side], b = roads[v][1 - side];
                if (code[b] >= 0) continue;
                meet(a, b, -1);
                if (code[a] < 0) continue;
                long late = sent[code[a]];
                for (int k = 0; k < hubCount[b]; k++) held[code[hubs[b][k]]] += late;
                cars[b] += late;
                held[code[a]] -= cars[b];
            }
            for (int side = 0; side < 2; side++) {
                int a = roads[v][side], b = roads[v][1 - side];
                if (closed[v]) {
                    if (code[a] < 0) near[a][degree[a]++] = b;
                    if (code[b] >= 0) hubs[a][hubCount[a]++] = b;
                } else {
                    if (code[a] < 0) degree[a] = drop(near[a], degree[a], b);
                    if (code[b] >= 0) hubCount[a] = drop(hubs[a], hubCount[a], b);
                }
            }
            for (int side = 0; side < 2 && closed[v]; side++) {
                int a = roads[v][side], b = roads[v][1 - side];
                if (code[b] >= 0) continue;
                meet(a, b, 1);
                if (code[a] < 0) continue;
                long late = sent[code[a]];
                held[code[a]] += cars[b];
                for (int k = 0; k < hubCount[b]; k++) held[code[hubs[b][k]]] -= late;
                cars[b] -= late;
            }
            closed[v] = !closed[v];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m + 1][2], events = new int[q][3];
        for (int i = 1; i <= m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long total : carsAround(n, roads, events)) out.append(total).append('\n');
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
