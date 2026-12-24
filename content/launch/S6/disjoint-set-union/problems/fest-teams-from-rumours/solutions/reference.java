import java.io.*;
import java.util.*;

public class Main {
    // returns the leader of x and leaves odd[x] as the bit from x to that leader
    static int root(int[] parent, int[] odd, int x) {
        int top = x, total = 0;
        while (parent[top] != top) {
            total ^= odd[top];
            top = parent[top];
        }
        while (x != top) {
            int next = parent[x], rest = total ^ odd[x];
            odd[x] = total;
            parent[x] = top;
            x = next;
            total = rest;
        }
        return top;
    }

    // rumours[i] is {t, a, b}. Add answers to the list and return {false rumours, ways}.
    static long[] teamRumours(int n, int[][] rumours, List<String> answers) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        int[] odd = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        int groups = n, bad = 0;
        for (int[] e : rumours) {
            int t = e[0], a = e[1], b = e[2];
            int ra = root(parent, odd, a), rb = root(parent, odd, b);
            int pa = a == ra ? 0 : odd[a], pb = b == rb ? 0 : odd[b];
            if (t == 3) {
                answers.add(ra != rb ? "unknown" : pa != pb ? "different" : "same");
            } else if (ra == rb) {
                if ((pa ^ pb) != t - 1) bad++;
            } else {
                if (size[ra] < size[rb]) {
                    int hold = ra;
                    ra = rb;
                    rb = hold;
                }
                parent[rb] = ra;
                odd[rb] = pa ^ pb ^ (t - 1);
                size[ra] += size[rb];
                groups--;
            }
            root(parent, odd, b);  // viz: rumour
        }
        long ways = 1;
        for (int i = 0; i < groups; i++) ways = ways * 2 % 1000000007;
        return new long[] {bad, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] rumours = new int[q][3];
        for (int[] e : rumours) for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        List<String> answers = new ArrayList<>();
        long[] totals = teamRumours(n, rumours, answers);
        StringBuilder out = new StringBuilder();
        for (String s : answers) out.append(s).append('\n');
        System.out.println(out.toString() + totals[0] + " " + totals[1]);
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
