import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(int[][] lots, long late, long budget) {
        long used = 0, cost = 0;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int[] x : lots) {
            used += x[1];
            if (x[2] > 0) heap.add(new int[] {x[3], x[2]});
            while (used > x[0] + late) {
                if (heap.isEmpty()) return false;
                int[] top = heap.peek();
                long take = Math.min(top[1], used - x[0] - late);
                used -= take;
                cost += take * top[0];
                top[1] -= (int) take;
                if (top[1] == 0) heap.poll();
            }
            if (cost > budget) return false;
        }
        return true;
    }

    // lot i: t[i] minutes, truck at d[i], at most s[i] minutes can be saved at c[i] rupees each
    static long leastLate(long budget, int[] t, int[] d, int[] s, int[] c) {
        int n = t.length;
        int[][] lots = new int[n][];
        long low = 0, high = 0;
        for (int i = 0; i < n; i++) {
            lots[i] = new int[] {d[i], t[i], s[i], c[i]};
            high += t[i];
        }
        Arrays.sort(lots, (a, b) -> Integer.compare(a[0], b[0]));
        while (low < high) {
            long mid = (low + high) / 2;
            if (fits(lots, mid, budget)) high = mid;  // viz: guess
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long budget = in.nextLong();
        int[] t = new int[n], d = new int[n], s = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            s[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(leastLate(budget, t, d, s, c));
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
