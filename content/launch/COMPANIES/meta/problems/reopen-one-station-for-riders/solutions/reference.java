import java.io.*;
import java.util.*;

public class Main {
    // w and isOpen are 1-indexed; link i joins us[i] and vs[i]. Return {station, value}.
    static long[] reopenStation(int n, long[] w, int[] isOpen, int[] us, int[] vs) {
        int m = us.length;
        int[] head = new int[n + 1];
        int[] next = new int[2 * m + 1];
        int[] to = new int[2 * m + 1];
        int edges = 0;
        for (int i = 0; i < m; i++) {
            to[++edges] = vs[i];
            next[edges] = head[us[i]];
            head[us[i]] = edges;
            to[++edges] = us[i];
            next[edges] = head[vs[i]];
            head[vs[i]] = edges;
        }
        int[] zone = new int[n + 1];
        long[] value = new long[n + 1];
        int zones = 0;
        long best = 0;
        int[] todo = new int[n + 1];
        for (int s = 1; s <= n; s++) {
            if (isOpen[s] == 0 || zone[s] != 0) continue;
            zone[s] = ++zones;
            int size = 0;
            todo[size++] = s;
            long total = 0;
            while (size > 0) {
                int a = todo[--size];
                total += w[a];  // viz: visit
                for (int e = head[a]; e != 0; e = next[e]) {
                    int b = to[e];
                    if (isOpen[b] != 0 && zone[b] == 0) {
                        zone[b] = zones;
                        todo[size++] = b;
                    }
                }
            }
            value[zones] = total;
            best = Math.max(best, total);
        }
        int station = 0;
        int[] used = new int[n + 1];
        for (int c = 1; c <= n; c++) {
            if (isOpen[c] != 0) continue;
            long total = w[c];
            for (int e = head[c]; e != 0; e = next[e]) {
                int z = zone[to[e]];
                if (z != 0 && used[z] != c) {
                    used[z] = c;
                    total += value[z];
                }
            }
            if (total > best) {  // viz: try
                best = total;
                station = c;
            }
        }
        return new long[] {station, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] w = new long[n + 1];
        int[] isOpen = new int[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        for (int i = 1; i <= n; i++) isOpen[i] = in.nextInt();
        int[] us = new int[m];
        int[] vs = new int[m];
        for (int i = 0; i < m; i++) {
            us[i] = in.nextInt();
            vs[i] = in.nextInt();
        }
        long[] answer = reopenStation(n, w, isOpen, us, vs);
        System.out.println(answer[0] + " " + answer[1]);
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
