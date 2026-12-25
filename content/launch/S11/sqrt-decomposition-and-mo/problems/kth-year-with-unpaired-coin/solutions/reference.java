import java.io.*;
import java.util.*;

public class Main {
    static final int S = 316;

    static byte[] odd;
    static int[] count;

    static void flip(int y) {
        odd[y] ^= 1;
        count[y / S] += odd[y] == 1 ? 1 : -1;
    }

    // Question j is trays l[j] .. r[j] (from 1) and the number k[j]. Return one answer for each.
    static int[] unpairedYears(int[] year, int[] l, int[] r, int[] k) {
        int n = year.length, q = l.length;
        int width = n / ((int) Math.sqrt(q) + 1) + 1;
        long[] keys = new long[q];
        for (int i = 0; i < q; i++) {
            int block = (l[i] - 1) / width;
            int end = r[i] - 1;
            if (block % 2 == 1) end = n - 1 - end;
            keys[i] = ((long) block * n + end) * q + i;
        }
        Arrays.sort(keys);
        odd = new byte[100001];
        count = new int[100000 / S + 1];
        int[] out = new int[q];
        int left = 0, right = -1;
        for (long key : keys) {
            int i = (int) (key % q);
            int a = l[i] - 1, b = r[i] - 1;
            while (left > a) flip(year[--left]);
            while (right < b) flip(year[++right]);
            while (left < a) flip(year[left++]);
            while (right > b) flip(year[right--]);
            int need = k[i], found = -1;
            for (int block = 0; block < count.length; block++) {
                if (count[block] >= need) {
                    int y = block * S - 1;
                    while (need > 0) need -= odd[++y];
                    found = y;
                    break;
                }
                need -= count[block];
            }
            out[i] = found;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] year = new int[n], l = new int[q], r = new int[q], k = new int[q];
        for (int i = 0; i < n; i++) year[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : unpairedYears(year, l, r, k)) sb.append(v).append('\n');
        System.out.print(sb);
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
