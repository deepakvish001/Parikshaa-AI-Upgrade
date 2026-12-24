import java.io.*;
import java.util.*;

public class Main {
    static int[] parent = new int[200001];

    static int root(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // first[i] and second[i] are the phone ids of card i. Return {customers, most cards}.
    static int[] countCustomers(int n, int[] first, int[] second) {
        for (int x = 0; x <= 200000; x++) parent[x] = x;
        for (int i = 0; i < n; i++) {
            int a = root(first[i]), b = root(second[i]);
            if (a != b) parent[a] = b;  // viz: join
        }
        int[] cards = new int[200001];
        int customers = 0, most = 0;
        for (int i = 0; i < n; i++) {
            int r = root(first[i]);
            if (cards[r] == 0) customers++;
            cards[r]++;  // viz: tally
            most = Math.max(most, cards[r]);
        }
        return new int[] {customers, most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] first = new int[n];
        int[] second = new int[n];
        for (int i = 0; i < n; i++) {
            first[i] = in.nextInt();
            second[i] = in.nextInt();
        }
        int[] answer = countCustomers(n, first, second);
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
