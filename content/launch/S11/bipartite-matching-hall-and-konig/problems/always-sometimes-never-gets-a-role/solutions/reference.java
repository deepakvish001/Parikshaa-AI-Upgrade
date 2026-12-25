import java.io.*;
import java.util.*;

public class Main {
    static boolean place(int x, java.util.List<java.util.List<Integer>> adj, int[] own, int[] other, boolean[] seen) {
        for (int y : adj.get(x)) {
            if (seen[y]) continue;
            seen[y] = true;
            if (other[y] == 0 || place(other[y], adj, own, other, seen)) {
                other[y] = x;
                own[x] = y;
                return true;
            }
        }
        return false;
    }

    static String letters(java.util.List<java.util.List<Integer>> adj, int[] own, int[] other) {
        int n = own.length;
        boolean[] out = new boolean[n];
        int[] todo = new int[n];
        int top = 0;
        for (int v = 1; v < n; v++)
            if (own[v] == 0) {
                out[v] = true;
                todo[top++] = v;
            }
        while (top > 0) {
            int v = todo[--top];
            for (int w : adj.get(v)) {
                int back = other[w];
                if (back != 0 && !out[back]) {
                    out[back] = true;
                    todo[top++] = back;
                }
            }
        }
        StringBuilder text = new StringBuilder();
        for (int v = 1; v < n; v++) text.append(adj.get(v).isEmpty() ? 'N' : out[v] ? 'S' : 'A');
        return text.toString();
    }

    // pairs holds {x, y}, numbered from 1. Return {actor letters, role letters}.
    static String[] castingChances(int n, int m, int[][] pairs) {
        java.util.List<java.util.List<Integer>> likes = new java.util.ArrayList<>(), fans = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) likes.add(new java.util.ArrayList<>());
        for (int i = 0; i <= m; i++) fans.add(new java.util.ArrayList<>());
        for (int[] p : pairs) {
            likes.get(p[0]).add(p[1]);
            fans.get(p[1]).add(p[0]);
        }
        int[] roleOf = new int[n + 1], actorOf = new int[m + 1];
        for (int x = 1; x <= n; x++) place(x, likes, roleOf, actorOf, new boolean[m + 1]);  // viz: try
        String actors = letters(likes, roleOf, actorOf);  // viz: side
        String roles = letters(fans, actorOf, roleOf);  // viz: side2
        return new String[] {actors, roles};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] pairs = new int[k][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        for (String line : castingChances(n, m, pairs)) System.out.println(line);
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
