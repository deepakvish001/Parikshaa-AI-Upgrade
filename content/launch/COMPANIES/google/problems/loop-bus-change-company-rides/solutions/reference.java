import java.io.*;
import java.util.*;

public class Main {
    // company[i] runs route i, which passes stops[i]. Return the smallest number of rides, or -1.
    static int minRides(int n, int[] company, int[][] stops) {
        if (n == 1) return 0;
        List<List<Integer>> through = new ArrayList<>();
        for (int s = 0; s <= n; s++) through.add(new ArrayList<>());
        for (int i = 0; i < company.length; i++)
            for (int s : stops[i]) through.get(s).add(i);
        boolean[] used = new boolean[company.length];
        boolean[] twice = new boolean[n + 1];
        int[] first = new int[n + 1];
        Arrays.fill(first, -1);
        first[1] = 0;
        List<int[]> waiting = new ArrayList<>();
        waiting.add(new int[] {1, 0, 0});
        for (int head = 0; head < waiting.size(); head++) {
            int stop = waiting.get(head)[0], last = waiting.get(head)[1], rides = waiting.get(head)[2];
            for (int i : through.get(stop)) {  // viz: take
                int c = company[i];
                if (used[i] || c == last) continue;
                used[i] = true;
                for (int s : stops[i]) {
                    if (s == n) return rides + 1;
                    if (first[s] < 0) {
                        first[s] = c;
                        waiting.add(new int[] {s, c, rides + 1});
                    } else if (!twice[s] && first[s] != c) {
                        twice[s] = true;
                        waiting.add(new int[] {s, c, rides + 1});
                    }
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] company = new int[m];
        int[][] stops = new int[m][];
        for (int i = 0; i < m; i++) {
            company[i] = in.nextInt();
            stops[i] = new int[in.nextInt()];
            for (int j = 0; j < stops[i].length; j++) stops[i][j] = in.nextInt();
        }
        System.out.println(minRides(n, company, stops));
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
