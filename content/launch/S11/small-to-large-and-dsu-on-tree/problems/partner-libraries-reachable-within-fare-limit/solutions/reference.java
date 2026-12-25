import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] root, int x) {
        while (root[x] != x) { root[x] = root[root[x]]; x = root[x]; }
        return x;
    }
    static long[] partnerPairs(int n, int m, int q, int[] subject, int[] language, int[][] links, int[] limit) {
        long side = n + 1;
        int[] root = new int[n + 1], size = new int[n + 1], next = new int[n + 1], tail = new int[n + 1];
        HashMap<Long, Integer> cnt = new HashMap<>(1 << 20);
        for (int x = 1; x <= n; x++) {
            root[x] = x;
            tail[x] = x;
            size[x] = 1;
            long base = x * side * side;
            cnt.merge(base + subject[x] * side, 1, Integer::sum);
            cnt.merge(base + language[x], 1, Integer::sum);
            cnt.merge(base + subject[x] * side + language[x], 1, Integer::sum);
        }
        Arrays.sort(links, (a, b) -> Integer.compare(a[2], b[2]));
        Integer[] order = new Integer[q];
        for (int i = 0; i < q; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(limit[a], limit[b]));
        long[] answer = new long[q];
        long total = 0;
        int used = 0;
        for (int j : order) {
            while (used < m && links[used][2] <= limit[j]) {
                int a = findRoot(root, links[used][0]), b = findRoot(root, links[used][1]);
                used++;
                if (a == b) continue;
                if (size[a] < size[b]) { int t = a; a = b; b = t; }
                long base = a * side * side;
                for (int x = b; x != 0; x = next[x]) {
                    total += cnt.getOrDefault(base + subject[x] * side, 0) + cnt.getOrDefault(base + language[x], 0) - cnt.getOrDefault(base + subject[x] * side + language[x], 0);  // viz: meet
                }
                for (int x = b; x != 0; x = next[x]) {
                    cnt.merge(base + subject[x] * side, 1, Integer::sum);
                    cnt.merge(base + language[x], 1, Integer::sum);
                    cnt.merge(base + subject[x] * side + language[x], 1, Integer::sum);
                }
                next[tail[a]] = b;
                tail[a] = tail[b];
                root[b] = a;
                size[a] += size[b];
            }
            answer[j] = total;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] subject = new int[n + 1], language = new int[n + 1], limit = new int[q];
        int[][] links = new int[m][3];
        for (int i = 1; i <= n; i++) subject[i] = in.nextInt();
        for (int i = 1; i <= n; i++) language[i] = in.nextInt();
        for (int j = 0; j < m; j++)
            for (int k = 0; k < 3; k++) links[j][k] = in.nextInt();
        for (int i = 0; i < q; i++) limit[i] = in.nextInt();
        long[] answer = partnerPairs(n, m, q, subject, language, links, limit);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) out.append(answer[i]).append(i + 1 < q ? " " : "\n");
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
