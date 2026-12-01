import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        // The window is trees l..r (0-based). cnt maps each fruit type in the window to how many
        // trees of that type it holds; a type is removed when its count drops to 0, so
        // cnt.size() is the number of different types in the window.
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int best = 0, l = 0;
        for (int r = 0; r < n; r++) {
            cnt.merge(t[r], 1, Integer::sum);  // grow: tree r joins on the right
            while (cnt.size() > 2) {  // 3 types: the leftmost tree leaves
                int x = t[l];
                if (cnt.merge(x, -1, Integer::sum) == 0) cnt.remove(x);
                l++;  // viz: shrink
            }
            if (r - l + 1 > best) {
                best = r - l + 1;  // viz: better
            }
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
