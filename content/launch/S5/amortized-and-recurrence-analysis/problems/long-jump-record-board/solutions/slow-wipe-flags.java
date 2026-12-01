import java.io.*;
import java.util.*;

public class Main {
    // Slow idea: never really remove anything. Keep every jump with a flag, and for a new jump
    // walk back over the whole history, skipping wiped entries. Correct, but wiped entries pile up,
    // and a walk can pass all of them again and again: O(n^2) in the worst case.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] hist = new int[n];
        boolean[] alive = new boolean[n];
        long total = 0;
        int most = 0, left = 0;
        for (int i = 0; i < n; i++) {
            int h = in.nextInt();
            int removed = 0;
            for (int j = i - 1; j >= 0; j--) {
                if (!alive[j]) continue;
                if (hist[j] <= h) {
                    alive[j] = false;
                    removed++;
                } else {
                    break;
                }
            }
            hist[i] = h;
            alive[i] = true;
            total += removed;
            most = Math.max(most, removed);
            left += 1 - removed;
        }
        System.out.println(total + " " + most + " " + left);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
