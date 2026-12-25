import java.io.*;
import java.util.*;

public class Main {
    // boss[i] and size[i] for smiths i = 1..n (boss[1] is 0). Return the n answers.
    static int[] longestRuns(int n, int[] boss, int[] size) {
        List<HashMap<Integer, Integer>> runs = new ArrayList<>();
        runs.add(null);
        int[] best = new int[n + 1];
        int[] answer = new int[n];
        for (int i = 1; i <= n; i++) {
            HashMap<Integer, Integer> one = new HashMap<>();
            one.put(size[i], 1);
            runs.add(one);
            best[i] = 1;
        }
        for (int i = n; i >= 1; i--) {
            answer[i - 1] = best[i];  // viz: done
            int p = boss[i];
            if (p == 0) continue;
            HashMap<Integer, Integer> small = runs.get(i);
            HashMap<Integer, Integer> big = runs.get(p);
            if (small.size() > big.size()) {
                HashMap<Integer, Integer> swap = small;
                small = big;
                big = swap;
            }
            runs.set(p, big);
            runs.set(i, null);
            int top = Math.max(best[p], best[i]);
            for (int x : small.keySet()) {
                if (big.containsKey(x)) continue;
                int left = big.getOrDefault(x - 1, 0);
                int right = big.getOrDefault(x + 1, 0);
                int length = left + right + 1;
                big.put(x, length);
                big.put(x - left, length);
                big.put(x + right, length);
                top = Math.max(top, length);
            }
            best[p] = top;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] boss = new int[n + 1];
        int[] size = new int[n + 1];
        for (int i = 2; i <= n; i++) boss[i] = in.nextInt();
        for (int i = 1; i <= n; i++) size[i] = in.nextInt();
        int[] answer = longestRuns(n, boss, size);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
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
