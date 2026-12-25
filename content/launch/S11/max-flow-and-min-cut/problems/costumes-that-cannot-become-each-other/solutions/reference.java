import java.io.*;
import java.util.*;

public class Main {
    static boolean augment(int x, int[][] later, int[] match, boolean[] used) {
        for (int y : later[x]) {
            if (used[y]) continue;
            used[y] = true;
            if (match[y] == 0 || augment(match[y], later, match, used)) {
                match[y] = x;
                return true;
            }
        }
        return false;
    }

    // rules[i] = {a, b}. Return the costumes of a largest group, in increasing order.
    static int[] largestGroup(int n, int[][] rules) {
        java.util.List<java.util.List<Integer>> after = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new java.util.ArrayList<>());
        for (int[] r : rules) after.get(r[0]).add(r[1]);
        int[][] later = new int[n + 1][];
        for (int start = 1; start <= n; start++) {
            boolean[] seen = new boolean[n + 1];
            seen[start] = true;
            int[] q = new int[n + 1];
            q[0] = start;
            int size = 1;
            for (int h = 0; h < size; h++)
                for (int y : after.get(q[h]))
                    if (!seen[y]) {
                        seen[y] = true;
                        q[size++] = y;
                    }
            later[start] = java.util.Arrays.copyOfRange(q, 1, size);
        }
        int[] match = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            augment(x, later, match, new boolean[n + 1]);  // viz: grow
        }
        boolean[] matched = new boolean[n + 1], leftDone = new boolean[n + 1], rightDone = new boolean[n + 1];
        for (int y = 1; y <= n; y++) matched[match[y]] = true;
        int[] q = new int[n + 1];
        int size = 0;
        for (int x = 1; x <= n; x++)
            if (!matched[x]) {
                leftDone[x] = true;
                q[size++] = x;
            }
        for (int h = 0; h < size; h++)
            for (int y : later[q[h]])
                if (!rightDone[y]) {
                    rightDone[y] = true;
                    int z = match[y];
                    if (z > 0 && !leftDone[z]) {
                        leftDone[z] = true;
                        q[size++] = z;
                    }
                }
        int count = 0;
        int[] group = new int[n];
        for (int v = 1; v <= n; v++)
            if (leftDone[v] && !rightDone[v]) group[count++] = v;
        return java.util.Arrays.copyOf(group, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] rules = new int[m][2];
        for (int[] r : rules) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        int[] group = largestGroup(n, rules);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < group.length; i++) out.append(i > 0 ? " " : "").append(group[i]);
        System.out.println(group.length);
        System.out.println(out);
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
