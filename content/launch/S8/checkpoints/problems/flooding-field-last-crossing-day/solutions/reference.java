import java.io.*;
import java.util.*;

public class Main {
    static boolean canCross(int[] flat, int c, int w, int day) {
        int size = flat.length;
        int[] best = new int[size];
        Arrays.fill(best, size + 1);
        boolean[] done = new boolean[size];
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        for (int x = 0; x < size; x += c) {
            best[x] = flat[x] <= day ? 1 : 0;
            if (best[x] == 1) queue.addLast(x);
            else queue.addFirst(x);
        }
        while (!queue.isEmpty()) {
            int x = queue.pollFirst();
            if (done[x]) continue;
            done[x] = true;
            if (best[x] > w) return false;
            if (x % c == c - 1) return true;
            int[] near = {x - c, x + c, x % c != 0 ? x - 1 : -1, (x + 1) % c != 0 ? x + 1 : -1};
            for (int y : near) {
                if (y < 0 || y >= size) continue;
                int wet = flat[y] <= day ? 1 : 0;
                int value = best[x] + wet;
                if (value < best[y]) {
                    best[y] = value;
                    if (wet == 1) queue.addLast(y);
                    else queue.addFirst(y);
                }
            }
        }
        return false;
    }

    static int lastDay(int[][] t, int w) {
        int r = t.length, c = t[0].length;
        int[] flat = new int[r * c];
        for (int i = 0; i < r; i++) System.arraycopy(t[i], 0, flat, i * c, c);
        int[] days = flat.clone();
        Arrays.sort(days);
        int m = 0;
        for (int v : days)
            if (m == 0 || days[m - 1] != v) days[m++] = v;
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (canCross(flat, c, w, days[mid]))  // viz: try
                lo = mid + 1;  // viz: yes
            else
                hi = mid;  // viz: no
        }
        return lo < m ? days[lo] - 1 : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), w = in.nextInt();
        int[][] t = new int[r][c];
        for (int[] row : t)
            for (int j = 0; j < c; j++) row[j] = in.nextInt();
        System.out.println(lastDay(t, w));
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
