import java.io.*;
import java.util.*;

public class Main {
    static final int T = 100000;
    static final int B = 300;

    static int[] table = new int[B * (B + 1) / 2 + 1];
    static int[] step = new int[T + 1];
    static int[] block = new int[T / 512 + 1];

    static void change(int p, int s, int d, int by) {
        if (p <= B) {
            int first = p * (p - 1) / 2;
            for (int c = s; c < s + d; c++) table[first + c] += by;
            return;
        }
        for (int start = s; start <= T; start += p) {
            step[start] += by;
            block[start >> 9] += by;
            int end = start + d;
            if (end <= T) {
                step[end] -= by;
                block[end >> 9] -= by;
            }
        }
    }

    // events[i] is {1, p, s, d}, {2, j, 0, 0} or {3, t, 0, 0}. Return the answers of type 3.
    static List<Integer> goldCounts(int[][] events) {
        List<Integer> out = new ArrayList<>();
        List<int[]> stands = new ArrayList<>();
        for (int[] ev : events) {
            if (ev[0] == 1) {
                stands.add(ev);
                change(ev[1], ev[2], ev[3], 1);
            } else if (ev[0] == 2) {
                int[] st = stands.get(ev[1] - 1);
                change(st[1], st[2], st[3], -1);
            } else {
                int t = ev[1], gold = 0;
                for (int i = 0; i < (t >> 9); i++) gold += block[i];
                for (int i = t >> 9 << 9; i <= t; i++) gold += step[i];
                for (int p = 1; p <= B; p++) gold += table[p * (p - 1) / 2 + t % p];
                out.add(gold);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int e = in.nextInt();
        int[][] events = new int[e][4];
        for (int[] ev : events) {
            ev[0] = in.nextInt();
            ev[1] = in.nextInt();
            if (ev[0] == 1) {
                ev[2] = in.nextInt();
                ev[3] = in.nextInt();
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int v : goldCounts(events)) sb.append(v).append('\n');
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
