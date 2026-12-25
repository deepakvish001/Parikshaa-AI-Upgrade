import java.io.*;
import java.util.*;

public class Main {
    static long[] chain(int n, int[][] smith, int[] ends) {
        final long mod = 1000000007L;
        int[] skills = new int[n];
        for (int i = 0; i < n; i++) skills[i] = smith[i][0];
        skills = java.util.Arrays.stream(skills).sorted().distinct().toArray();
        int size = 1;
        while (size < skills.length) size *= 2;
        int depth = Integer.numberOfTrailingZeros(size) + 1;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) (smith[i][0] + smith[i][1]) * n + i;
        java.util.Arrays.sort(order);
        int[] count = new int[2 * size];
        for (int i = 0; i < n; i++)
            for (int node = size + java.util.Arrays.binarySearch(skills, smith[i][0]); node > 0; node >>= 1) count[node]++;
        int[][] reach = new int[2 * size][];
        int[][] top = new int[2 * size][];
        long[][] num = new long[2 * size][];
        for (int k = 1; k < 2 * size; k++) {
            reach[k] = new int[count[k]];
            top[k] = new int[count[k] + 1];
            num[k] = new long[count[k] + 1];
            count[k] = 0;
        }
        int[][] place = new int[n][depth];
        for (long key : order) {
            int i = (int) (key % n);
            int node = size + java.util.Arrays.binarySearch(skills, smith[i][0]);
            for (int level = 0; node > 0; node >>= 1, level++) {
                place[i][level] = count[node];
                reach[node][count[node]++] = smith[i][0] + smith[i][1];
            }
        }
        long answer = 0, routes = 0;
        int[] nodes = new int[4 * depth];
        for (int j = 0; j < n; j++) {
            int s = smith[j][0], d = smith[j][2], v = smith[j][3];
            int lo = size + lower(skills, s - d);
            int hi = size + lower(skills, s + 1);
            int used = 0;
            for (; lo < hi; lo >>= 1, hi >>= 1) {
                if ((lo & 1) == 1) nodes[used++] = lo++;
                if ((hi & 1) == 1) nodes[used++] = --hi;
            }
            int best = 0;
            long ways = 0;
            for (int a = 0; a < used; a++) {
                int node = nodes[a];
                for (int k = reach[node].length - lower(reach[node], s); k > 0; k &= k - 1) {
                    if (top[node][k] > best) {
                        best = top[node][k];
                        ways = num[node][k];
                    } else if (top[node][k] == best) {
                        ways += num[node][k];
                    }
                }
            }
            int total = best + v;
            ends[j] = total;
            ways = best > 0 ? ways % mod : 1;  // viz: take
            if (total > answer) {
                answer = total;
                routes = ways;
            } else if (total == answer) {
                routes = (routes + ways) % mod;
            }
            int node = size + java.util.Arrays.binarySearch(skills, s);
            for (int level = 0; node > 0; node >>= 1, level++) {
                int m = reach[node].length;
                for (int k = m - place[j][level]; k <= m; k += k & -k) {
                    if (total > top[node][k]) {
                        top[node][k] = total;
                        num[node][k] = ways;
                    } else if (total == top[node][k]) {
                        num[node][k] = (num[node][k] + ways) % mod;
                    }
                }
            }
        }
        return new long[] {answer, routes};
    }

    // smith[i] = {s, r, d, v} in queue order. Return {total, best routes modulo 1000000007, goldsmiths in all of them}.
    static long[] bestCrown(int n, int[][] smith) {
        int[] ahead = new int[n], behind = new int[n];
        long[] front = chain(n, smith, ahead);
        int[][] mirrored = new int[n][];
        for (int i = 0; i < n; i++) {
            int[] x = smith[n - 1 - i];
            mirrored[i] = new int[] {100001 - x[0], x[2], x[1], x[3]};
        }
        chain(n, mirrored, behind);
        long[] spans = new long[n];
        int size = 0;
        for (int i = 0; i < n; i++)
            if (ahead[i] + behind[n - 1 - i] - smith[i][3] == front[0])
                spans[size++] = (long) (ahead[i] - smith[i][3]) << 32 | ahead[i];
        java.util.Arrays.sort(spans, 0, size);
        long must = 0, far = 0;
        for (int k = 0; k < size; k++) {
            long a = spans[k] >> 32, b = spans[k] & 0xffffffffL;
            if (a >= far && (k + 1 == size || spans[k + 1] >> 32 >= b)) must++;
            far = Math.max(far, b);
        }
        return new long[] {front[0], front[1], must};
    }

    static int lower(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] smith = new int[n][4];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < 4; k++) smith[i][k] = in.nextInt();
        long[] answer = bestCrown(n, smith);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
