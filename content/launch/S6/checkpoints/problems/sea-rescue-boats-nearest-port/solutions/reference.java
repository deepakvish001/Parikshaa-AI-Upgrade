import java.io.*;
import java.util.*;

public class Main {
    // routes[i] is {u, v}. Return the count of each base and then the unreachable count.
    static int[] portsServed(int n, int[][] routes, int[] bases) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : routes) {
            adj.get(r[0]).add(r[1]);
            adj.get(r[1]).add(r[0]);
        }
        int[] owner = new int[n + 1], queue = new int[n];
        int[] sorted = bases.clone();
        Arrays.sort(sorted);
        int size = 0;
        for (int b : sorted) {
            owner[b] = b;
            queue[size++] = b;
        }
        for (int i = 0; i < size; i++) {
            int x = queue[i];
            for (int y : adj.get(x)) {
                if (owner[y] == 0) {
                    owner[y] = owner[x];  // viz: claim
                    queue[size++] = y;
                }
            }
        }
        int[] served = new int[n + 1], out = new int[bases.length + 1];
        for (int x = 1; x <= n; x++) served[owner[x]]++;
        for (int i = 0; i < bases.length; i++) out[i] = served[bases[i]];
        out[bases.length] = served[0];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] routes = new int[m][2];
        for (int[] r : routes) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        int[] bases = new int[k];
        for (int i = 0; i < k; i++) bases[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : portsServed(n, routes, bases)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
