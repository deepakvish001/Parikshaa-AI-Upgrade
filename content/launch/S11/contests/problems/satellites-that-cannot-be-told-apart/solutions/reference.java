import java.io.*;
import java.util.*;

public class Main {
    // model[1..n]. Return the number of twins of satellites 1..n.
    static int[] twins(int n, int[] model, int[][] links) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < n + 2; i++) near.add(new ArrayList<>());
        for (int[] e : links) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] degree = new int[n + 1];
        List<Integer> layer = new ArrayList<>();
        for (int x = 1; x <= n; x++) {
            degree[x] = near.get(x).size();
            if (degree[x] <= 1) layer.add(x);
        }
        int left = n;
        while (left > 2) {
            left -= layer.size();
            List<Integer> inner = new ArrayList<>();
            for (int x : layer)
                for (int y : near.get(x))
                    if (--degree[y] == 1) inner.add(y);
            layer = inner;
        }
        int root = layer.get(0);
        int[] color = Arrays.copyOf(model, n + 2);
        if (layer.size() == 2) {
            int a = layer.get(0), b = layer.get(1);
            root = n + 1;
            near.get(a).set(near.get(a).indexOf(b), root);
            near.get(b).set(near.get(b).indexOf(a), root);
            near.get(root).add(a);
            near.get(root).add(b);
        }
        int[] parent = new int[n + 2], order = new int[n + 2];
        order[0] = root;
        int count = 1;
        for (int h = 0; h < count; h++) {
            int x = order[h];
            for (int y : near.get(x))
                if (y != parent[x]) {
                    parent[y] = x;
                    order[count++] = y;
                }
        }
        int[] shape = new int[n + 2], group = new int[n + 2];
        HashMap<String, Integer> shapes = new HashMap<>();
        for (int i = count - 1; i >= 0; i--) {
            int x = order[i];
            int[] kids = new int[near.get(x).size()];
            int k = 0;
            for (int y : near.get(x))
                if (y != parent[x]) kids[k++] = shape[y];
            Arrays.sort(kids, 0, k);
            StringBuilder key = new StringBuilder().append(color[x]);
            for (int j = 0; j < k; j++) key.append(',').append(kids[j]);
            shape[x] = shapes.computeIfAbsent(key.toString(), s -> shapes.size() + 1);  // viz: shape
        }
        HashMap<Long, Integer> groups = new HashMap<>();
        for (int i = 0; i < count; i++) {
            int x = order[i];
            long key = group[parent[x]] * 1000003L + shape[x];
            group[x] = groups.computeIfAbsent(key, s -> groups.size() + 1);
        }
        int[] amount = new int[groups.size() + 1], answer = new int[n];
        for (int x = 1; x <= n; x++) amount[group[x]]++;
        for (int x = 1; x <= n; x++) answer[x - 1] = amount[group[x]];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] model = new int[n + 1];
        for (int i = 1; i <= n; i++) model[i] = in.nextInt();
        int[][] links = new int[n - 1][2];
        for (int[] e : links) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : twins(n, model, links)) out.append(x).append(' ');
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
