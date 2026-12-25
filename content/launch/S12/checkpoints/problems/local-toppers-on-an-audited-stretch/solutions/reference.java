import java.io.*;
import java.util.*;

public class Main {
    // queries[k] = {l, r}, 1-based. Return the number of local toppers of each.
    static int[] localToppers(int d, int[] votes, int[][] queries) {
        int n = votes.length;
        int[] low = new int[n + 1];
        int[] high = new int[n + 1];
        int[] st = new int[n];
        int top = 0;
        for (int i = 1; i <= n; i++) {
            while (top > 0 && votes[st[top - 1] - 1] < votes[i - 1]) top--;
            if (top > 0 && i - st[top - 1] <= d) low[i] = st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n; i >= 1; i--) {
            high[i] = n + 1;
            while (top > 0 && votes[st[top - 1] - 1] < votes[i - 1]) top--;
            if (top > 0 && st[top - 1] - i <= d) high[i] = st[top - 1];
            st[top++] = i;
        }
        List<List<int[]>> events = new ArrayList<>();
        List<List<int[]>> asked = new ArrayList<>();
        for (int i = 0; i <= n + 1; i++) {
            events.add(new ArrayList<>());
            asked.add(new ArrayList<>());
        }
        for (int i = 1; i <= n; i++) {
            events.get(low[i] + 1).add(new int[] {i, 1});  // viz: box
            events.get(i + 1).add(new int[] {i, -1});
        }
        for (int k = 0; k < queries.length; k++) asked.get(queries[k][0]).add(new int[] {queries[k][1], k});
        int[] tree = new int[n + 2];
        int[] answer = new int[queries.length];
        for (int l = 1; l <= n; l++) {
            for (int[] e : events.get(l)) {
                for (int at = e[0]; at <= n; at += at & -at) tree[at] += e[1];
                for (int at = high[e[0]]; at <= n; at += at & -at) tree[at] -= e[1];
            }
            for (int[] a : asked.get(l)) {
                int total = 0;
                for (int at = a[0]; at > 0; at &= at - 1) total += tree[at];
                answer[a[1]] = total;  // viz: ask
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), d = in.nextInt();
        int[] votes = new int[n];
        for (int i = 0; i < n; i++) votes[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int count : localToppers(d, votes, queries)) out.append(count).append('\n');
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
