import java.io.*;
import java.util.*;

public class Main {
    // colour[i] is the colour of bead i + 1; wire i joins from[i] and to[i]. Return {looks, alone}.
    static int[] hookDesigns(int n, int[] colour, int[] from, int[] to) {
        List<List<Integer>> near = new ArrayList<>();
        for (int v = 0; v <= n; v++) near.add(new ArrayList<>());
        for (int i = 0; i < n - 1; i++) {
            near.get(from[i]).add(to[i]);
            near.get(to[i]).add(from[i]);
        }
        int[] degree = new int[n + 1];
        List<Integer> layer = new ArrayList<>();
        for (int v = 1; v <= n; v++) {
            degree[v] = near.get(v).size();
            if (degree[v] <= 1) layer.add(v);
        }
        int left = n;
        while (left > 2) {
            left -= layer.size();
            List<Integer> inner = new ArrayList<>();
            for (int v : layer)
                for (int w : near.get(v))
                    if (--degree[w] == 1) inner.add(w);
            layer = inner;
        }
        int root = layer.get(0);
        if (layer.size() == 2) {
            int a = layer.get(0), b = layer.get(1);
            root = 0;
            near.get(a).set(near.get(a).indexOf(b), 0);
            near.get(b).set(near.get(b).indexOf(a), 0);
            near.get(0).add(a);
            near.get(0).add(b);
        }
        int[] parent = new int[n + 1];
        Arrays.fill(parent, -1);
        List<Integer> order = new ArrayList<>();
        order.add(root);
        for (int i = 0; i < order.size(); i++) {
            int v = order.get(i);
            for (int w : near.get(v))
                if (w != parent[v]) {
                    parent[w] = v;
                    order.add(w);
                }
        }
        TreeMap<int[], Integer> codes = new TreeMap<>(Arrays::compare);
        int[] size = new int[n + 1];
        for (int v : order) if (v != root) size[parent[v]]++;
        int[][] key = new int[n + 1][];
        for (int v : order) {
            key[v] = new int[size[v] + 1];
            key[v][0] = v > 0 ? colour[v - 1] : 0;
        }
        int[] filled = new int[n + 1];
        int[] part = new int[n + 1];
        for (int i = order.size() - 1; i >= 0; i--) {
            int v = order.get(i);
            Arrays.sort(key[v], 1, key[v].length);
            Integer old = codes.get(key[v]);
            if (old == null) {
                old = codes.size();
                codes.put(key[v], old);
            }
            part[v] = old;
            if (v != root) key[parent[v]][++filled[parent[v]]] = old;
        }
        HashMap<Long, Integer> places = new HashMap<>();
        int[] look = new int[n + 1];
        for (int i = 1; i < order.size(); i++) {
            int v = order.get(i);
            long pair = look[parent[v]] * 1000003L + part[v];
            look[v] = places.computeIfAbsent(pair, p -> places.size() + 1);  // viz: look
        }
        int[] times = new int[places.size() + 1];
        for (int v = 1; v <= n; v++) times[look[v]]++;
        int looks = 0, alone = 0;
        for (int x : times) {
            if (x > 0) looks++;
            if (x == 1) alone++;
        }
        return new int[] {looks, alone};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] colour = new int[n];
        for (int i = 0; i < n; i++) colour[i] = in.nextInt();
        int[] from = new int[n - 1];
        int[] to = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        int[] answer = hookDesigns(n, colour, from, to);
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
