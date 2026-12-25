import java.io.*;
import java.util.*;

public class Main {
    static long trios(long a) {
        int b = (int) a;
        return b * (b - 1) * (b - 2) / 6;
    }

    // road[i] < i is joined to i for i = 2..n, g[1..n] are the regiments. Return the count.
    static long meetingTrios(int n, int[] road, int[] g) {
        int[] below = new int[n + 1], place = new int[n + 1], nextFree = new int[n + 1], up = new int[n], turn = new int[n];
        Arrays.fill(below, 1);
        Arrays.fill(nextFree, 1);
        for (int i = n; i > 1; i--) below[road[i]] += below[i];
        for (int i = 2; i <= n; i++) {
            int p = road[i];
            place[i] = nextFree[p];
            nextFree[p] += below[i];
            nextFree[i] = place[i] + 1;
            up[place[i]] = place[p];
        }
        for (int i = 1; i <= n; i++) turn[place[i]] = g[i];
        List<int[]> low = new ArrayList<>();
        low.add(up);
        for (int span = 1; 2 * span <= n; span *= 2) {
            int[] old = low.get(low.size() - 1), row = new int[n - 2 * span + 1];
            for (int t = 0; t < row.length; t++) row[t] = Math.min(old[t], old[t + span]);
            low.add(row);
        }
        long[] roads = new long[n], tops = new long[n];
        List<List<Integer>> forts = new ArrayList<>();
        for (int r = 0; r <= n; r++) forts.add(new ArrayList<>());
        for (int t = 0; t < n; t++) forts.get(turn[t]).add(t);
        for (List<Integer> own : forts) {
            if (own.isEmpty()) continue;
            int top = own.get(0), last = top;
            roads[top]++;
            for (int i = 1; i < own.size(); i++) {
                int t = own.get(i), j = 31 - Integer.numberOfLeadingZeros(t - last);
                int[] row = low.get(j);
                int meet = Math.min(row[last + 1], row[t + 1 - (1 << j)]);
                roads[t]++;
                roads[meet]--;
                top = Math.min(top, meet);
                last = t;
            }
            roads[top]--; tops[top]++;  // viz: regiment
        }
        long answer = 0;
        for (int t = n - 1; t >= 0; t--) {
            if (t > 0) roads[up[t]] += roads[t];
            answer += trios(roads[t] + tops[t]) - trios(roads[t]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] road = new int[n + 1], g = new int[n + 1];
        for (int i = 2; i <= n; i++) road[i] = in.nextInt();
        for (int i = 1; i <= n; i++) g[i] = in.nextInt();
        System.out.println(meetingTrios(n, road, g));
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
