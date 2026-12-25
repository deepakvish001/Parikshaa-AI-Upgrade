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
        // TODO: your code here
        return 0;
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
        // solve and print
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
