import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(int n, int d, long[] have, long[] room) {
        int width = n - 2 * d - 1;
        if (width <= 0) return true;
        long[] value = new long[3 * n + 1];
        int[] at = new int[3 * n + 1];
        int head = 0, tail = 0;
        for (int r = n; r < 2 * n + width - 1; r++) {
            if (r < 2 * n) {
                long start = have[r] - room[r - d];
                while (tail > head && value[tail - 1] >= start) tail--;
                value[tail] = start;
                at[tail++] = r;
            }
            while (at[head] <= r - width) head++;
            long lack = have[r + 1] - room[r + d + 1] - value[head];  // viz: arc
            if (lack > 0) return false;
        }
        return true;
    }

    static int shortestWalk(int n, int[] scouts, int[] beds) {
        long[] have = new long[3 * n + 1], room = new long[3 * n + 1];
        for (int i = 0; i < 3 * n; i++) {
            have[i + 1] = have[i] + scouts[i % n];
            room[i + 1] = room[i] + beds[i % n];
        }
        if (have[n] > room[n]) return -1;
        int low = 0, high = n / 2;
        while (low < high) {
            int mid = (low + high) / 2;
            if (fits(n, mid, have, room)) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] scouts = new int[n], beds = new int[n];
        for (int i = 0; i < n; i++) scouts[i] = in.nextInt();
        for (int i = 0; i < n; i++) beds[i] = in.nextInt();
        System.out.println(shortestWalk(n, scouts, beds));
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
