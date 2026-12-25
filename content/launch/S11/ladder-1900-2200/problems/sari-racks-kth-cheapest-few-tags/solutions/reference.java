import java.io.*;
import java.util.*;

public class Main {
    static int[][] racks;
    static int usedCalls = 0;

    static int ask(int i, int j) {
        if (++usedCalls > 2500) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        if (i < 1 || i > racks.length || j < 1 || j > racks[i - 1].length) {
            System.out.println("No such tag");
            System.exit(0);
        }
        return racks[i - 1][j - 1];
    }

    // Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i.
    static int findPrice(int m, int k, int[] size) {
        int[] start = new int[m], seenAt = new int[m], seen = new int[m];
        Arrays.fill(seenAt, -1);
        int step = 1 << 20;
        while (true) {
            int live = 0;
            for (int i = 0; i < m; i++)
                if (start[i] < size[i]) live++;
            int share = Math.max(1, k / live);
            while (step > share) step /= 2;
            int best = 0, chosen = -1, last = 0;
            for (int i = 0; i < m; i++) {
                if (start[i] >= size[i]) continue;
                int j = Math.min(start[i] + step, size[i]) - 1;
                if (seenAt[i] != j) {
                    seenAt[i] = j;
                    seen[i] = ask(i + 1, j + 1);
                }
                if (chosen < 0 || seen[i] < best) {
                    best = seen[i];
                    chosen = i;
                    last = j;
                }
            }
            int gone = last - start[chosen] + 1;
            if (gone >= k) return best;
            k -= gone;  // viz: drop
            start[chosen] = last + 1;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int k = in.nextInt();
        racks = new int[m][];
        int[] size = new int[m];
        for (int i = 0; i < m; i++) {
            size[i] = in.nextInt();
            racks[i] = new int[size[i]];
            for (int j = 0; j < size[i]; j++) racks[i][j] = in.nextInt();
        }
        System.out.println(findPrice(m, k, size));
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
