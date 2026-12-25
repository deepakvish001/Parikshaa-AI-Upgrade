import java.io.*;
import java.util.*;

public class Main {
    static int[][] ends, at;
    static int[] color, cnt;

    static java.util.List<Integer> walk(int x, int c, int d) {
        java.util.List<Integer> path = new java.util.ArrayList<>();
        while (at[x][c] >= 0) {
            int i = at[x][c];
            path.add(i);
            x = ends[i][0] + ends[i][1] - x;
            int t = c;
            c = d;
            d = t;
        }
        return path;
    }

    static void flip(java.util.List<Integer> path, int c, int d) {
        for (int i : path) at[ends[i][0]][color[i]] = at[ends[i][1]][color[i]] = -1;
        for (int i : path) {
            cnt[color[i]]--;
            color[i] = c + d - color[i];
            cnt[color[i]]++;
            at[ends[i][0]][color[i]] = at[ends[i][1]][color[i]] = i;
        }
    }

    // pairs holds {x, y}, numbered from 1. Return {days, day of rehearsal 1, day of rehearsal 2, ...}.
    static int[] planRehearsals(int a, int b, int k, int[][] pairs) {
        int e = pairs.length;
        ends = new int[e][];
        int[] deg = new int[a + b];
        int most = 0;
        for (int i = 0; i < e; i++) {
            ends[i] = new int[] {pairs[i][0] - 1, a + pairs[i][1] - 1};
            for (int x : ends[i]) most = Math.max(most, ++deg[x]);
        }
        int days = Math.max(most, (e + k - 1) / k);
        at = new int[a + b][days];
        for (int[] row : at) java.util.Arrays.fill(row, -1);
        color = new int[e];
        cnt = new int[days];
        for (int i = 0; i < e; i++) {
            int u = ends[i][0], v = ends[i][1], pick = -1;
            for (int c = 0; c < days && pick < 0; c++)
                if (at[u][c] < 0 && at[v][c] < 0) pick = c;
            if (pick < 0) {
                int other = 0;
                pick = 0;
                while (at[u][pick] >= 0) pick++;
                while (at[v][other] >= 0) other++;
                flip(walk(v, pick, other), pick, other);
            }
            color[i] = pick;
            at[u][pick] = at[v][pick] = i;
            cnt[pick]++;  // viz: paint
        }
        while (true) {
            int big = 0, small = 0;
            for (int c = 1; c < days; c++) {
                if (cnt[c] > cnt[big]) big = c;
                if (cnt[c] < cnt[small]) small = c;
            }
            if (cnt[big] <= k) break;
            for (int s = 0; s < a + b; s++) {
                if (at[s][big] < 0 || at[s][small] >= 0) continue;
                java.util.List<Integer> path = walk(s, big, small);
                if (path.size() % 2 == 1) {
                    flip(path, big, small);
                    break;
                }
            }
        }
        int[] out = new int[e + 1];
        out[0] = days;
        for (int i = 0; i < e; i++) out[i + 1] = color[i] + 1;
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), e = in.nextInt(), k = in.nextInt();
        int[][] pairs = new int[e][2];
        for (int[] q : pairs) {
            q[0] = in.nextInt();
            q[1] = in.nextInt();
        }
        int[] answer = planRehearsals(a, b, k, pairs);
        System.out.println(answer[0]);
        StringBuilder text = new StringBuilder();
        for (int i = 1; i <= e; i++) text.append(answer[i]).append(' ');
        System.out.println(text.toString().trim());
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
