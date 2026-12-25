import java.io.*;
import java.util.*;

public class Main {
    static class Stock {
        HashMap<Integer, Long> total = new HashMap<>();
        HashMap<Long, Integer> exact = new HashMap<>();
        int score = 0, above = 0;

        void add(int t, long c) {
            long old = total.getOrDefault(t, 0L);
            long now = old + c;
            total.put(t, now);
            if (old > score) exact.merge(old, -1, Integer::sum);
            if (now > score) {
                exact.merge(now, 1, Integer::sum);
                if (old <= score) above++;  // viz: more
            }
            while (above > score) {
                score++;
                Integer gone = exact.remove((long) score);
                if (gone != null) above -= gone;  // viz: raise
            }
        }
    }

    // parent, title and copies are for sections 1..n (index 0 unused). Return the scores of 1..n.
    static int[] sectionScores(int n, int[] parent, int[] title, int[] copies) {
        Stock[] bag = new Stock[n + 1];
        for (int v = 0; v <= n; v++) bag[v] = new Stock();
        int[] answer = new int[n];
        for (int v = n; v >= 1; v--) {
            bag[v].add(title[v], copies[v]);
            answer[v - 1] = bag[v].score;
            if (v == 1) break;
            int p = parent[v];
            if (bag[v].total.size() > bag[p].total.size()) {
                Stock s = bag[v];
                bag[v] = bag[p];
                bag[p] = s;
            }
            for (Map.Entry<Integer, Long> e : bag[v].total.entrySet()) bag[p].add(e.getKey(), e.getValue());
            bag[v] = null;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] title = new int[n + 1];
        int[] copies = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) title[i] = in.nextInt();
        for (int i = 1; i <= n; i++) copies[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int s : sectionScores(n, parent, title, copies)) out.append(s).append(' ');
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
