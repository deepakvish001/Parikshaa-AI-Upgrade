import java.io.*;
import java.util.*;

public class Main {
    // parent[i] is the bag around bag i (i >= 2); weight[i] for i = 1..n.
    static int heavyBags(int n, int limit, int[] parent, int[] weight) {
        int[] total = weight.clone();
        int heavy = 0;
        for (int bag = n; bag >= 2; bag--) {
            total[parent[bag]] += total[bag];  // viz: add
        }
        for (int bag = 1; bag <= n; bag++)
            if (total[bag] > limit) heavy++;
        return heavy;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int limit = in.nextInt();
        int[] weight = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) weight[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(heavyBags(n, limit, parent, weight));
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
