import java.io.*;
import java.util.*;

public class Main {
    // Return a safe list with at least tiles.length / (k + 1) numbers.
    static List<Integer> safeTiles(int k, int[] tiles) {
        final long P = 2147483647L;
        long parts = k * k - 1, r = 1001999;
        while (true) {
            r = r * 48271 % P;
            List<Integer> chosen = new ArrayList<>();
            for (int tile : tiles) {
                long rest = tile * r % P;
                if (P < rest * parts && rest * parts < k * P) {  // viz: tile
                    chosen.add(tile);
                }
            }
            if (chosen.size() * (k + 1) >= tiles.length) return chosen;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] tiles = new int[n];
        for (int i = 0; i < n; i++) tiles[i] = in.nextInt();
        List<Integer> chosen = safeTiles(k, tiles);
        StringBuilder out = new StringBuilder();
        out.append(chosen.size()).append('\n');
        for (int i = 0; i < chosen.size(); i++) out.append(i > 0 ? " " : "").append(chosen.get(i));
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
