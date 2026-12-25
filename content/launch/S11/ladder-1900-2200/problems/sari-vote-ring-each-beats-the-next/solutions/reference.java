import java.io.*;
import java.util.*;

public class Main {
    static int[] wins, lost, ring;
    static boolean[] inside;
    static int size;

    static void add(char[][] beat, int v, int pos) {
        System.arraycopy(ring, pos, ring, pos + 1, size - pos);
        ring[pos] = v;
        size++;
        inside[v] = true;
        for (int u = 0; u < beat.length; u++) {
            if (beat[u][v] == '1') wins[u]++;
            else if (u != v) lost[u]++;
        }
    }

    // beat[i][j] == '1' means sari i+1 beat sari j+1. Return the ring (1-based) or an empty array.
    static int[] winningRing(int n, char[][] beat) {
        ring = new int[n];
        wins = new int[n];
        lost = new int[n];
        inside = new boolean[n];
        ring[0] = 0;
        size = 1;
        inside[0] = true;
        for (int v = 0; v < n; v++) {
            wins[v] = beat[v][0] == '1' ? 1 : 0;
            lost[v] = beat[0][v] == '1' ? 1 : 0;
        }
        while (size < n) {
            int mixed = -1;
            for (int v = 0; v < n && mixed < 0; v++)
                if (!inside[v] && wins[v] > 0 && lost[v] > 0) mixed = v;
            if (mixed >= 0) {
                for (int i = 0; i < size; i++) {
                    if (beat[ring[i]][mixed] == '1' && beat[mixed][ring[(i + 1) % size]] == '1') {
                        add(beat, mixed, i + 1);  // viz: one
                        break;
                    }
                }
                continue;
            }
            int low = -1, high = -1;
            for (int b = 0; b < n && low < 0; b++) {
                if (inside[b] || lost[b] == 0) continue;
                for (int a = 0; a < n; a++)
                    if (!inside[a] && wins[a] > 0 && beat[b][a] == '1') {
                        low = b;
                        high = a;
                        break;
                    }
            }
            if (low < 0) return new int[0];
            add(beat, low, 1);  // viz: two
            add(beat, high, 2);
        }
        for (int i = 0; i < n; i++) ring[i]++;
        return ring;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[][] beat = new char[n][];
        for (int i = 0; i < n; i++) beat[i] = in.next().toCharArray();
        StringBuilder out = new StringBuilder();
        int[] answer = winningRing(n, beat);
        if (answer.length == 0) out.append(-1);
        for (int v : answer) out.append(v).append(' ');
        System.out.println(out);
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
