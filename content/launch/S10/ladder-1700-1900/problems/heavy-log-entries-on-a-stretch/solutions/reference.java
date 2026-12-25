import java.io.*;
import java.util.*;

public class Main {
    static int[] heavyLog(int[] flight, int[] weight, int[][] queries) {
        int n = flight.length, q = queries.length;
        int[] head = new int[n + 1], link = new int[q];
        Arrays.fill(head, -1);
        for (int k = 0; k < q; k++) {
            link[k] = head[queries[k][1]];
            head[queries[k][1]] = k;
        }
        // each flight's stack is a linked chain: under[i] is the bag below bag i
        int[] top = new int[n + 1], under = new int[n + 1], tree = new int[n + 1], answer = new int[q];
        int marks = 0;
        for (int i = 1; i <= n; i++) {
            int at = top[flight[i - 1]];
            while (at > 0 && weight[at - 1] < weight[i - 1]) at = under[at];
            int block = at;  // viz: bag
            under[i] = at;
            top[flight[i - 1]] = i;
            if (block > 0) {
                marks++;
                for (int j = block; j <= n; j += j & -j) tree[j]++;
            }
            for (int k = head[i]; k >= 0; k = link[k]) {
                int l = queries[k][0], before = 0;
                for (int j = l - 1; j > 0; j &= j - 1) before += tree[j];
                answer[k] = i - l + 1 - (marks - before);
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] flight = new int[n], weight = new int[n];
        for (int i = 0; i < n; i++) flight[i] = in.nextInt();
        for (int i = 0; i < n; i++) weight[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : heavyLog(flight, weight, queries)) out.append(x).append('\n');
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
