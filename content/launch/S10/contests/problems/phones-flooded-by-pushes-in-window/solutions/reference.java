import java.io.*;
import java.util.*;

public class Main {
    static int[] floodedPhones(int n, int k, int d, int[] times, int[] phones, int[][] queries) {
        int[] tree = new int[n + 1];
        int[] answer = new int[queries.length];
        java.util.List<java.util.List<int[]>> ends = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) ends.add(new java.util.ArrayList<>());
        for (int j = 0; j < queries.length; j++) ends.get(queries[j][1]).add(new int[] {queries[j][0], j});
        java.util.HashMap<Integer, java.util.ArrayList<Integer>> where = new java.util.HashMap<>();
        java.util.HashMap<Integer, Integer> mark = new java.util.HashMap<>();
        int marked = 0;
        for (int r = 1; r <= n; r++) {
            int phone = phones[r - 1];
            java.util.ArrayList<Integer> mine = where.computeIfAbsent(phone, x -> new java.util.ArrayList<>());
            mine.add(r);
            if (mine.size() >= k) {
                int start = mine.get(mine.size() - k);
                if (times[r - 1] - times[start - 1] <= d) {  // viz: push
                    Integer old = mark.get(phone);
                    if (old == null) marked++;
                    else for (int i = old; i <= n; i += i & -i) tree[i]--;
                    mark.put(phone, start);
                    for (int i = start; i <= n; i += i & -i) tree[i]++;
                }
            }
            for (int[] e : ends.get(r)) {
                int below = 0;
                for (int i = e[0] - 1; i > 0; i &= i - 1) below += tree[i];
                answer[e[1]] = marked - below;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), k = in.nextInt(), d = in.nextInt();
        int[] times = new int[n], phones = new int[n];
        for (int i = 0; i < n; i++) {
            times[i] = in.nextInt();
            phones[i] = in.nextInt();
        }
        int[][] queries = new int[q][2];
        for (int j = 0; j < q; j++) {
            queries[j][0] = in.nextInt();
            queries[j][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : floodedPhones(n, k, d, times, phones, queries)) out.append(v).append('\n');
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
