import java.io.*;
import java.util.*;

public class Main {
    static final int ROOM = 1 << 22;
    static int[] L = new int[ROOM], R = new int[ROOM], low = new int[ROOM], high = new int[ROOM], gap = new int[ROOM];
    static int used;

    static void pull(int v) {
        int x = L[v], y = R[v];
        if (x != 0 && y != 0) {
            low[v] = low[x];
            high[v] = high[y];
            gap[v] = Math.max(Math.max(gap[x], gap[y]), low[y] - high[x]);
        } else {
            int c = x != 0 ? x : y;
            low[v] = low[c];
            high[v] = high[c];
            gap[v] = gap[c];
        }
    }

    static int addBook(int v, int lo, int hi, int number) {
        if (v == 0) v = ++used;
        if (lo == hi) {
            low[v] = high[v] = number;
            return v;
        }
        int mid = lo + (hi - lo) / 2;
        if (number <= mid) L[v] = addBook(L[v], lo, mid, number);
        else R[v] = addBook(R[v], mid + 1, hi, number);
        pull(v);
        return v;
    }

    static int piece;

    // Returns the tree of the books of v outside a..b and leaves the books inside in piece.
    static int cutOut(int v, int lo, int hi, int a, int b) {
        piece = 0;
        if (v == 0 || b < lo || hi < a) return v;
        if (a <= lo && hi <= b) {
            piece = v;
            return 0;  // viz: cut
        }
        int mid = lo + (hi - lo) / 2;
        int w = ++used;
        L[v] = cutOut(L[v], lo, mid, a, b);
        L[w] = piece;
        R[v] = cutOut(R[v], mid + 1, hi, a, b);
        R[w] = piece;
        piece = 0;
        if (L[w] != 0 || R[w] != 0) {
            pull(w);
            piece = w;
        }
        if (L[v] == 0 && R[v] == 0) return 0;
        pull(v);
        return v;
    }

    static int mergeTrees(int v, int w) {
        if (v == 0 || w == 0) return v != 0 ? v : w;
        L[v] = mergeTrees(L[v], L[w]);
        R[v] = mergeTrees(R[v], R[w]);
        pull(v);
        return v;
    }

    // books[i] is {room, number}; moves[j] is {u, v, a, b}. Return {gap of u, gap of v} for every move.
    static int[][] widestGaps(int s, int[][] books, int[][] moves) {
        used = 0;
        int[] root = new int[s + 1];
        for (int[] book : books) root[book[0]] = addBook(root[book[0]], 1, 1000000000, book[1]);
        int[][] out = new int[moves.length][];
        for (int j = 0; j < moves.length; j++) {
            int u = moves[j][0], v = moves[j][1];
            root[u] = cutOut(root[u], 1, 1000000000, moves[j][2], moves[j][3]);
            root[v] = mergeTrees(root[v], piece);
            out[j] = new int[] {gap[root[u]], gap[root[v]]};  // viz: say
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt(), q = in.nextInt();
        int[][] books = new int[n][2], moves = new int[q][4];
        for (int[] book : books) for (int j = 0; j < 2; j++) book[j] = in.nextInt();
        for (int[] move : moves) for (int j = 0; j < 4; j++) move[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int[] r : widestGaps(s, books, moves)) sb.append(r[0]).append(' ').append(r[1]).append('\n');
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
