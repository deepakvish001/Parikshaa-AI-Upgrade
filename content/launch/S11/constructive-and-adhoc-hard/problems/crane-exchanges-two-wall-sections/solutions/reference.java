import java.io.*;
import java.util.*;

public class Main {
    // Return the moves as {a, b, c, d}, places numbered from 1.
    static List<int[]> swapSections(int[] p) {
        int n = p.length;
        List<int[]> moves = new ArrayList<>();
        int[] part = new int[n];
        for (int i = 0; i < n; i++) {
            int j = i;
            while (p[j] != i + 1) j++;  // viz: find
            if (j == i) continue;
            int s = i;
            for (int x = i + 1; x < j; x++)
                if (p[x] > p[s]) s = x;
            int y = p[s], q = n;
            if (y < n) {
                q = j;
                while (p[q] != y + 1) q++;
            }
            System.arraycopy(p, j, part, 0, q - j);
            System.arraycopy(p, s + 1, part, q - j, j - s - 1);
            System.arraycopy(p, i, part, q - s - 1, s + 1 - i);
            System.arraycopy(part, 0, p, i, q - i);
            moves.add(new int[] {i + 1, s + 1, j + 1, q});
        }
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] p = new int[n];
            for (int i = 0; i < n; i++) p[i] = in.nextInt();
            List<int[]> moves = swapSections(p);
            out.append(moves.size()).append('\n');
            for (int[] m : moves) out.append(m[0]).append(' ').append(m[1]).append(' ').append(m[2]).append(' ').append(m[3]).append('\n');
        }
        System.out.print(out);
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
