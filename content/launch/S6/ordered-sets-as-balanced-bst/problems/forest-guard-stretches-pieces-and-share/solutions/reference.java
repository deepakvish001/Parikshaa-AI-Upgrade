import java.io.*;
import java.util.*;

public class Main {
    static TreeMap<Integer, Integer> owner = new TreeMap<>();

    static void cut(int x, int n) {
        if (x <= n && !owner.containsKey(x)) owner.put(x, owner.lowerEntry(x).getValue());
    }

    // orders[i] is {l, r, g}. Return {pieces, kilometres of g} after each.
    static int[][] guardPath(int n, int[][] orders) {
        int[] held = new int[100001];
        held[0] = n;
        owner.put(1, 0);
        int[][] answers = new int[orders.length][];
        for (int i = 0; i < orders.length; i++) {
            int l = orders[i][0], r = orders[i][1], g = orders[i][2];
            cut(l, n);
            cut(r + 1, n);
            Integer at = l;
            while (at != null && at <= r) {
                Integer after = owner.higherKey(at);
                int end = after == null ? n + 1 : after;
                held[owner.remove(at)] -= end - at;
                at = after;
            }
            owner.put(l, g);
            held[g] += r - l + 1;
            Map.Entry<Integer, Integer> right = owner.higherEntry(l), left = owner.lowerEntry(l);
            if (right != null && right.getValue() == g) owner.remove(right.getKey());
            if (left != null && left.getValue() == g) owner.remove(l);
            answers[i] = new int[] {owner.size(), held[g]};  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] orders = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int k = 0; k < 3; k++) orders[i][k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : guardPath(n, orders)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
