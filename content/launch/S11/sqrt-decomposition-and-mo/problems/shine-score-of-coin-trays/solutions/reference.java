import java.io.*;
import java.util.*;

public class Main {
    static int[] have, atLeast;

    static void takeIn(int y) {
        atLeast[++have[y]]++;
    }

    static void throwOut(int y) {
        atLeast[have[y]--]--;
    }

    // Section k is trays l[k] .. r[k], counted from 1. Return one score for each section.
    static int[] shineScores(int[] year, int[] l, int[] r) {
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
        have = new int[100001];
        atLeast = new int[n + 2];
        int[] out = new int[q];
        int left = 0, right = -1, h = 0;
        for (long key : keys) {
            int i = (int) (key % q);
            int a = l[i] - 1, b = r[i] - 1;
            while (left > a) takeIn(year[--left]);
            while (right < b) takeIn(year[++right]);
            while (left < a) throwOut(year[left++]);
            while (right > b) throwOut(year[right--]);
            while (atLeast[h + 1] >= h + 1) h++;
            while (h > 0 && atLeast[h] < h) h--;
            out[i] = h;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] year = new int[n], l = new int[q], r = new int[q];
        for (int i = 0; i < n; i++) year[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : shineScores(year, l, r)) sb.append(v).append('\n');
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
