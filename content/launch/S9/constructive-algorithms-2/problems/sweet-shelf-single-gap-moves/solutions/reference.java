import java.io.*;
import java.util.*;

public class Main {
    static int[] shelf, pos, moves;
    static int gap, total;

    static void take(int place) {
        int box = shelf[place];
        moves[total++] = place;
        shelf[gap] = box;
        pos[box] = gap;
        shelf[place] = 0;
        gap = place;
    }

    // shelf[i] is the box in place i (1-based, 0 = empty). Fill moves and total.
    static void tidyShelf(int n) {
        pos = new int[n];
        for (int i = 1; i <= n; i++) pos[shelf[i]] = i;
        gap = pos[0];
        while (gap != n) take(pos[gap]);  // viz: home
        for (int i = 1; i < n; i++) {
            if (shelf[i] != i) {
                take(i);  // viz: park
                while (gap != n) take(pos[gap]);  // viz: chain
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        shelf = new int[n + 1];
        for (int i = 1; i <= n; i++) shelf[i] = in.nextInt();
        moves = new int[2 * n];
        tidyShelf(n);
        System.out.println(total);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < total; i++) sb.append(moves[i]).append(' ');
        if (total > 0) System.out.println(sb.toString().trim());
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
