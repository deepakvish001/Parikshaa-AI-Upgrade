import java.io.*;
import java.util.*;

public class Main {
    static int choose(int n, int k) {
        if (k < 0 || k > n) return 0;
        long ways = 1;
        for (int i = 1; i <= k; i++) ways = Math.min(ways * (n - k + i) / i, 1000000000L);
        return (int) ways;
    }

    // firstDay holds n children, team after team. Return the other days in the same form.
    static int[][] campPlan(int n, int k, int[] firstDay) {
        int groups = n / k, days = choose(n - 1, k - 1), kinds = 1;
        int[][] kind = new int[days][groups];  // which half team stands at each place of a day
        int[][][] teams = new int[days][groups][k];
        int[] size = new int[days * n + 1];  // size[s] = children in half team s
        for (int child = 0; child < n; child++) {
            int m = kinds;
            int[] room = new int[m], used = new int[m], came = new int[m], mark = new int[m];
            int[] head = new int[m], after = new int[days], pick = new int[days];  // head, after: days that took s
            for (int s = 0; s < m; s++) {
                if (size[s] < k) room[s] = choose(n - child - 1, k - 1 - size[s]);
                head[s] = -1;
                mark[s] = -1;
            }
            for (int d = 0; d < days; d++) {
                int best = -1, spare = 0;
                for (int s : kind[d]) {
                    if (room[s] - used[s] > spare) {
                        best = s;
                        spare = room[s] - used[s];
                    }
                }
                pick[d] = best;
                if (best >= 0) {
                    used[best]++;
                    after[d] = head[best];
                    head[best] = d;
                }
            }
            int[] queue = new int[days];
            for (int start = 0; start < days; start++) {
                if (pick[start] >= 0) continue;
                int free = -1, end = 1;
                queue[0] = start;
                for (int i = 0; i < end && free < 0; i++) {
                    for (int s : kind[queue[i]]) {
                        if (mark[s] == start || room[s] == 0) continue;
                        mark[s] = start;
                        came[s] = queue[i];
                        if (used[s] < room[s]) {
                            free = s;
                            break;
                        }
                        for (int d = head[s]; d >= 0; d = after[d]) queue[end++] = d;
                    }
                }
                while (free >= 0) {
                    int d = came[free], old = pick[d];
                    if (old >= 0) {
                        used[old]--;
                        if (head[old] == d) {
                            head[old] = after[d];
                        } else {
                            int e = head[old];
                            while (after[e] != d) e = after[e];
                            after[e] = after[d];
                        }
                    }
                    pick[d] = free;
                    used[free]++;
                    after[d] = head[free];
                    head[free] = d;
                    free = old;
                }
            }
            int[] grown = new int[m];
            for (int d = 0; d < days; d++) {
                int s = pick[d], place = 0;
                if (grown[s] == 0) {
                    grown[s] = kinds;
                    size[kinds++] = size[s] + 1;  // viz: join
                }
                while (kind[d][place] != s) place++;
                kind[d][place] = grown[s];
                teams[d][place][size[s]] = child;
            }
        }
        int[] name = new int[n];
        int[][] plan = new int[days - 1][n];
        for (int d = 0; d < days; d++) {
            for (int i = 0; i < n; i++) {
                int c = teams[d][i / k][i % k];
                if (d == 0) name[c] = firstDay[i];
                else plan[d - 1][i] = name[c];
            }
        }
        return plan;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] firstDay = new int[n];
        for (int i = 0; i < n; i++) firstDay[i] = in.nextInt();
        int[][] plan = campPlan(n, k, firstDay);
        StringBuilder out = new StringBuilder();
        out.append(plan.length).append('\n');
        for (int[] day : plan) {
            for (int c : day) out.append(c).append(' ');
            out.append('\n');
        }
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
