import java.io.*;
import java.util.*;

public class Main {
    // b[t - 1] is the grant of day t; group i has last day d[i] and pays w[i]. Return the income.
    static long bestSeason(int m, int[] b, int[] d, int[] w) {
        int n = d.length;
        int[] head = new int[m + 1], next = new int[n], amount = new int[m + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < n; i++) {
            next[i] = head[d[i]];
            head[d[i]] = i;
            amount[d[i]]++;
        }
        long income = 0;
        PriorityQueue<Integer> groups = new PriorityQueue<>(), days = new PriorityQueue<>();
        for (int t = 1; t <= m; t++) {
            for (int i = head[t]; i >= 0; i = next[i]) {
                groups.add(w[i]);
                income += w[i];
                if (groups.size() > t) income -= groups.poll();
            }
        }
        int able = 0;  // groups that can come on day t or later
        for (int t = m; t >= 1; t--) {
            able += amount[t];
            days.add(b[t - 1]);
            income += b[t - 1];
            if (days.size() > able) income -= days.poll();  // viz: day
        }
        return income;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] b = new int[m], d = new int[n], w = new int[n];
        for (int t = 0; t < m; t++) b[t] = in.nextInt();
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(bestSeason(m, b, d, w));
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
