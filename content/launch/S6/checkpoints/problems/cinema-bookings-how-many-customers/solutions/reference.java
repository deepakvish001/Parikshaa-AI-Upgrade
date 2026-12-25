import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // bookings[i] = {phone, card}. Return {customers, most bookings}.
    static int[] countCustomers(int n, int[][] bookings) {
        final int SHIFT = 200000;
        int[] parent = new int[2 * SHIFT + 1], total = new int[2 * SHIFT + 1];
        for (int i = 0; i <= 2 * SHIFT; i++) parent[i] = i;
        for (int[] row : bookings) {
            int a = find(parent, row[0]), b = find(parent, SHIFT + row[1]);
            if (a != b) parent[a] = b;
        }
        int people = 0, most = 0;
        for (int[] row : bookings) {
            int root = find(parent, row[0]);
            if (total[root] == 0) people++;
            total[root]++;  // viz: count
            most = Math.max(most, total[root]);
        }
        return new int[] {people, most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] bookings = new int[n][2];
        for (int[] row : bookings) {
            row[0] = in.nextInt();
            row[1] = in.nextInt();
        }
        int[] a = countCustomers(n, bookings);
        System.out.println(a[0] + " " + a[1]);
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
