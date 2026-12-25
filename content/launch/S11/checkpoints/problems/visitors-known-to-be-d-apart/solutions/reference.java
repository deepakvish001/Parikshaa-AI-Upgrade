import java.io.*;
import java.util.*;

public class Main {
    // Note k says time[u[k]] - time[v[k]] = w[k]. Return the number of D-pairs after each note.
    static long[] knownPairs(int n, long d, int[] u, int[] v, long[] w) {
        int[] group = new int[n + 1], size = new int[n + 1], next = new int[n + 1], tail = new int[n + 1];
        long[] time = new long[n + 1];
        List<HashMap<Long, Integer>> have = new ArrayList<>();
        have.add(null);
        for (int x = 1; x <= n; x++) {
            group[x] = x;
            size[x] = 1;
            tail[x] = x;
            HashMap<Long, Integer> one = new HashMap<>();
            one.put(0L, 1);
            have.add(one);
        }
        long total = 0;
        long[] answer = new long[u.length];
        for (int k = 0; k < u.length; k++) {
            int big = group[u[k]], small = group[v[k]];
            if (big != small) {
                long shift = time[u[k]] - w[k] - time[v[k]];
                if (size[big] < size[small]) {
                    int swap = big;
                    big = small;
                    small = swap;
                    shift = -shift;
                }
                HashMap<Long, Integer> target = have.get(big);
                for (int x = small; x != 0; x = next[x]) {
                    long t = time[x] + shift;
                    total += target.getOrDefault(t + d, 0);
                    if (d != 0) total += target.getOrDefault(t - d, 0);
                }
                for (int x = small; x != 0; x = next[x]) {
                    time[x] += shift;
                    group[x] = big;
                    target.merge(time[x], 1, Integer::sum);  // viz: move
                }
                next[tail[big]] = small;
                tail[big] = tail[small];
                size[big] += size[small];
                have.set(small, null);
            }
            answer[k] = total;  // viz: note
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long d = in.nextLong();
        int[] u = new int[m], v = new int[m];
        long[] w = new long[m];
        for (int k = 0; k < m; k++) {
            u[k] = in.nextInt();
            v[k] = in.nextInt();
            w[k] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long x : knownPairs(n, d, u, v, w)) out.append(x).append('\n');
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
