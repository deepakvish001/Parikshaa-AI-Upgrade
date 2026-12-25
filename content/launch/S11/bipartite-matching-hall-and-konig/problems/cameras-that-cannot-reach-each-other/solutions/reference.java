import java.io.*;
import java.util.*;

public class Main {
    static java.util.List<java.util.List<Integer>> adj;
    static int[] taker;
    static boolean[] seen;

    static boolean augment(int u) {
        for (int v : adj.get(u)) {
            if (seen[v]) continue;
            seen[v] = true;
            if (taker[v] < 0 || augment(taker[v])) {
                taker[v] = u;
                return true;
            }
        }
        return false;
    }

    // doors holds {u, v}, rooms numbered from 1. Return the chosen rooms.
    static java.util.List<Integer> cameraRooms(int n, int[][] doors) {
        java.util.List<java.util.List<Integer>> out = new java.util.ArrayList<>();
        adj = new java.util.ArrayList<>();
        for (int i = 0; i < n; i++) {
            out.add(new java.util.ArrayList<>());
            adj.add(new java.util.ArrayList<>());
        }
        for (int[] d : doors) out.get(d[0] - 1).add(d[1] - 1);
        boolean[][] reach = new boolean[n][n];
        int[] stack = new int[n];
        for (int s = 0; s < n; s++) {
            int top = 0;
            stack[top++] = s;
            reach[s][s] = true;
            while (top > 0)
                for (int w : out.get(stack[--top]))
                    if (!reach[s][w]) {
                        reach[s][w] = true;
                        stack[top++] = w;
                    }
        }
        java.util.List<Integer> reps = new java.util.ArrayList<>();
        for (int v = 0; v < n; v++) {
            boolean first = true;
            for (int u = 0; u < v; u++)
                if (reach[u][v] && reach[v][u]) first = false;
            if (first) reps.add(v);
        }
        for (int u : reps)
            for (int v : reps)
                if (u != v && reach[u][v]) adj.get(u).add(v);
        taker = new int[n];
        java.util.Arrays.fill(taker, -1);
        boolean[] matched = new boolean[n], left = new boolean[n], right = new boolean[n];
        for (int u : reps) {
            seen = new boolean[n];
            augment(u);
        }
        for (int v = 0; v < n; v++)
            if (taker[v] >= 0) matched[taker[v]] = true;
        int top = 0;
        for (int u : reps)
            if (!matched[u]) {
                left[u] = true;
                stack[top++] = u;
            }
        while (top > 0) {
            int u = stack[--top];
            for (int v : adj.get(u)) {
                right[v] = true;
                int w = taker[v];
                if (w >= 0 && !left[w]) {
                    left[w] = true;
                    stack[top++] = w;
                }
            }
        }
        java.util.List<Integer> chosen = new java.util.ArrayList<>();
        for (int v : reps)
            if (left[v] && !right[v]) chosen.add(v + 1);  // viz: pick
        return chosen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] doors = new int[m][2];
        for (int[] d : doors) {
            d[0] = in.nextInt();
            d[1] = in.nextInt();
        }
        java.util.List<Integer> rooms = cameraRooms(n, doors);
        System.out.println(rooms.size());
        StringBuilder text = new StringBuilder();
        for (int r : rooms) text.append(r).append(' ');
        System.out.println(text.toString().trim());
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
