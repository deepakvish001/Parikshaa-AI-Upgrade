import java.io.*;
import java.util.*;

public class Main {
    static int[] path;
    static int size;

    // Return the r rows, or null when there is no way.
    static String[] layTiles(int r, int c, int r1, int c1, int r2, int c2) {
        int total = r * c;
        int one = (r1 - 1) * c + c1 - 1, two = (r2 - 1) * c + c2 - 1;
        int low = Math.min(one, two), high = Math.max(one, two);
        int[] order = new int[total];
        if (r == 1 || c == 1) {
            for (int i = 0; i < total; i++) order[i] = i;
            if (low % 2 != 0 || (high - low - 1) % 2 != 0 || (total - 1 - high) % 2 != 0) return null;
        } else {
            if (total % 2 != 0 || (r1 + c1 + r2 + c2) % 2 == 0) return null;
            boolean flip = r % 2 == 1;
            int a = flip ? c : r, b = flip ? r : c;
            path = new int[total];
            size = 0;
            for (int j = 0; j < b; j++) path[size++] = flip ? j * c : j;
            for (int i = 1; i < a; i++)
                for (int k = 1; k < b; k++) {
                    int j = i % 2 == 1 ? b - k : k;
                    path[size++] = flip ? j * c + i : i * c + j;
                }
            for (int i = a - 1; i > 0; i--) path[size++] = flip ? i : i * c;
            int cut = 0;
            while (path[cut] != low) cut++;
            for (int k = 0; k < total; k++) order[k] = path[(cut + 1 + k) % total];
        }
        char[] board = new char[total];
        Arrays.fill(board, '*');
        int half = -1;
        for (int cell : order) {
            if (cell == one || cell == two) continue;
            if (half < 0) {
                half = cell;  // viz: open
                continue;
            }
            int d = cell - half;
            if (d == 1 && c > 1) { board[half] = 'R'; board[cell] = 'L'; }
            else if (d == -1 && c > 1) { board[half] = 'L'; board[cell] = 'R'; }
            else if (d > 0) { board[half] = 'D'; board[cell] = 'U'; }
            else { board[half] = 'U'; board[cell] = 'D'; }
            half = -1;  // viz: tile
        }
        String[] out = new String[r];
        for (int i = 0; i < r; i++) out[i] = new String(board, i * c, c);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
        String[] out = layTiles(r, c, r1, c1, r2, c2);
        if (out == null) {
            System.out.println("NO");
            return;
        }
        System.out.println("YES");
        System.out.println(String.join("\n", out));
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
