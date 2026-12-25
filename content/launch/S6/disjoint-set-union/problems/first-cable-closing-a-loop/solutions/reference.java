import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // cables[i] is {a, b}. Return {first wasted cable or -1, number of wasted cables}.
    static int[] loopCables(int n, int[][] cables) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        int first = -1, wasted = 0;
        for (int i = 0; i < cables.length; i++) {
            int ra = root(parent, cables[i][0]), rb = root(parent, cables[i][1]);
            if (ra == rb) {
                wasted++;
                if (first == -1) first = i + 1;
            } else {
                if (size[ra] < size[rb]) {
                    int hold = ra;
                    ra = rb;
                    rb = hold;
                }
                parent[rb] = ra;
                size[ra] += size[rb];
            }
            rb = root(parent, cables[i][1]);  // viz: cable
        }
        return new int[] {first, wasted};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] cables = new int[m][2];
        for (int[] c : cables) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        int[] answer = loopCables(n, cables);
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
