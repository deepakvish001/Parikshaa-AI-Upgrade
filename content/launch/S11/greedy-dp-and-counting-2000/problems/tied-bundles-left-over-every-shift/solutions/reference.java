import java.io.*;
import java.util.*;

public class Main {
    static long totalLeft(int[] a) {
        int n = a.length;
        int[][] ends = new int[n][48];
        long[][] sums = new long[n][48];
        int[] count = new int[n];
        long[] whole = new long[n + 1];
        long total = 0;
        for (int x = n - 1; x >= 0; x--) {
            int level = a[x], last = x, size = 1;
            long before = 0;
            ends[x][0] = x;
            while (true) {
                int y = last + 1;
                if (y == n) {
                    whole[x] = before + 1;
                    break;
                }
                int step = level - a[y];
                if (step < 0 || step >= count[y]) {
                    whole[x] = before + (n - last) + whole[y];
                    break;
                }
                int reach = ends[y][step];
                before += reach - last + sums[y][step];  // viz: tie
                last = reach;
                level++;
                ends[x][size] = last;
                sums[x][size++] = before;
            }
            count[x] = size;
            total += whole[x];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(totalLeft(a));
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
