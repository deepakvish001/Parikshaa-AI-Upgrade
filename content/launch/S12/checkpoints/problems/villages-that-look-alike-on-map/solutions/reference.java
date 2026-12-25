import java.io.*;
import java.util.*;

public class Main {
    // road i joins u[i] and v[i]. Return {number of kinds, size of the largest kind}.
    static int[] kindsOfVillages(int n, int[] u, int[] v) {
        List<List<Integer>> near = new ArrayList<>();
        for (int a = 0; a < n + 2; a++) near.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            near.get(u[i]).add(v[i]);
            near.get(v[i]).add(u[i]);
        }
        int[] degree = new int[n + 2];
        List<Integer> layer = new ArrayList<>();
        for (int a = 1; a <= n; a++) {
            degree[a] = near.get(a).size();
            if (degree[a] <= 1) layer.add(a);
        }
        int left = n;
        while (left > 2) {
            left -= layer.size();
            List<Integer> after = new ArrayList<>();
            for (int a : layer)
                for (int b : near.get(a))
                    if (--degree[b] == 1) after.add(b);
            layer = after;
        }
        int root = layer.get(0);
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
        int found = 1;
        for (int i = 0; i < found; i++) {
            int a = order[i];
            for (int b : near.get(a))
                if (b != parent[a]) {
                    parent[b] = a;
                    order[found++] = b;
                }
        }
        Map<String, Integer> shapes = new HashMap<>();
        int[] code = new int[n + 2];
        List<List<Integer>> kids = new ArrayList<>();
        for (int a = 0; a < n + 2; a++) kids.add(new ArrayList<>());
        for (int i = found - 1; i >= 0; i--) {
            int a = order[i];
            Collections.sort(kids.get(a));
            String key = kids.get(a).toString();
            code[a] = shapes.computeIfAbsent(key, k -> shapes.size());  // viz: shape
            kids.get(parent[a]).add(code[a]);
        }
        Map<Long, Integer> kinds = new HashMap<>();
        int[] kind = new int[n + 2], many = new int[n + 3];
        for (int i = 1; i < found; i++) {
            int a = order[i];
            long key = (long) kind[parent[a]] * 1000000 + code[a];
            Integer id = kinds.get(key);
            if (id == null) {
                id = kinds.size() + 1;
                kinds.put(key, id);
            }
            kind[a] = id;
            if (a <= n) many[id]++;
        }
        if (root <= n) many[0] = 1;
        int total = 0, largest = 0;
        for (int c : many)
            if (c > 0) {
                total++;
                largest = Math.max(largest, c);
            }
        return new int[] {total, largest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] answer = kindsOfVillages(n, u, v);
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
