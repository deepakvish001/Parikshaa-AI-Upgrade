import java.io.*;
import java.util.*;

public class Main {
    static int findBoss(int[] boss, int x) {
        while (boss[x] != x) {
            boss[x] = boss[boss[x]];
            x = boss[x];
        }
        return x;
    }

    // routes holds {u, v, t}, queries holds {x, need}, branches from 1. Return one day per query.
    static int[] firstDays(int[] books, int[][] routes, long[][] queries) {
        int n = books.length;
        int[] boss = new int[n + 1];
        int[] answer = new int[queries.length];
        long[] total = new long[n + 1];
        List<PriorityQueue<long[]>> waiting = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            boss[i] = i;
            if (i > 0) total[i] = books[i - 1];
            waiting.add(new PriorityQueue<>((p, r) -> Long.compare(p[0], r[0])));
        }
        for (int i = 0; i < queries.length; i++) {
            int x = (int) queries[i][0];
            long need = queries[i][1];
            if (need <= total[x]) answer[i] = 0;
            else {
                answer[i] = -1;
                waiting.get(x).add(new long[] {need, i});
            }
        }
        Arrays.sort(routes, (p, r) -> Integer.compare(p[2], r[2]));
        for (int[] route : routes) {
            int a = findBoss(boss, route[0]), b = findBoss(boss, route[1]);
            if (a == b) continue;
            if (waiting.get(a).size() < waiting.get(b).size()) {
                int swap = a;
                a = b;
                b = swap;
            }
            boss[b] = a;
            total[a] += total[b];  // viz: join
            PriorityQueue<long[]> big = waiting.get(a);
            big.addAll(waiting.get(b));
            waiting.get(b).clear();
            while (!big.isEmpty() && big.peek()[0] <= total[a]) {
                answer[(int) big.poll()[1]] = route[2];  // viz: give
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] books = new int[n];
        for (int i = 0; i < n; i++) books[i] = in.nextInt();
        int[][] routes = new int[m][3];
        for (int[] route : routes)
            for (int j = 0; j < 3; j++) route[j] = in.nextInt();
        long[][] queries = new long[q][2];
        for (long[] query : queries) {
            query[0] = in.nextInt();
            query[1] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int day : firstDays(books, routes, queries)) out.append(day).append(' ');
        System.out.println(out.toString().trim());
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
