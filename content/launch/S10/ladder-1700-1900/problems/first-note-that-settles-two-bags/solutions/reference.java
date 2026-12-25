import java.io.*;
import java.util.*;

public class Main {
    static int[] up, when, flip, group;
    static int side;

    static int climb(int v) {
        side = 0;
        while (up[v] != v) {
            side ^= flip[v];
            v = up[v];
        }
        return v;
    }

    static String[] firstKnown(int n, int[][] notes, int[][] asks) {
        up = new int[n + 1];
        when = new int[n + 1];
        flip = new int[n + 1];
        group = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            when[i] = 1000000000;
            group[i] = 1;
        }
        for (int j = 1; j <= notes.length; j++) {
            int[] e = notes[j - 1];
            int a = climb(e[0]);
            int sideU = side;
            int b = climb(e[1]);
            int sideV = side;
            if (a != b) {
                if (group[a] < group[b]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                up[b] = a; when[b] = j;  // viz: join
                flip[b] = sideU ^ sideV ^ e[2];
                group[a] += group[b];
            }
        }
        String[] answers = new String[asks.length];
        for (int i = 0; i < asks.length; i++) {
            int x = asks[i][0], y = asks[i][1], last = 0, parity = 0;
            while (x != y) {
                if (when[x] > when[y]) {
                    int t = x;
                    x = y;
                    y = t;
                }
                if (up[x] == x) break;
                last = Math.max(last, when[x]);
                parity ^= flip[x];
                x = up[x];
            }
            answers[i] = x == y ? last + (parity == 1 ? " O" : " S") : "-1";  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] notes = new int[m][3];
        for (int[] e : notes) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.next().equals("O") ? 1 : 0;
        }
        int[][] asks = new int[q][2];
        for (int[] a : asks) {
            a[0] = in.nextInt();
            a[1] = in.nextInt();
        }
        System.out.println(String.join("\n", firstKnown(n, notes, asks)));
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
