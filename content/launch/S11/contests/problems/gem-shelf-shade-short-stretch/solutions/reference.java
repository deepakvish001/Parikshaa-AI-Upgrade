import java.io.*;
import java.util.*;

public class Main {
    // Return {length, start} of the shortest stretch that can make t, or {-1, -1}.
    static int[] shortestStretch(int n, int t, int[] a) {
        int[] code = new int[30];
        int[] pos = new int[30];
        int[] best = {-1, -1};
        for (int right = 1; right <= n; right++) {
            int x = a[right - 1], where = right;
            for (int bit = 29; bit >= 0; bit--) {
                if (((x >> bit) & 1) == 0) continue;
                if (code[bit] == 0) {
                    code[bit] = x;
                    pos[bit] = where;
                    break;
                }
                if (pos[bit] < where) {
                    int y = code[bit];
                    code[bit] = x;
                    x = y;
                    int p = pos[bit];
                    pos[bit] = where;
                    where = p;
                }
                x ^= code[bit];
            }
            int rest = t, left = right;
            for (int bit = 29; bit >= 0; bit--) {
                if (((rest >> bit) & 1) != 0 && code[bit] != 0) {
                    rest ^= code[bit];
                    left = Math.min(left, pos[bit]);
                }
            }
            if (rest == 0 && (best[0] < 0 || right - left + 1 < best[0])) best = new int[] {right - left + 1, left};  // viz: end
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = shortestStretch(n, t, a);
        System.out.println(answer[0] < 0 ? "-1" : answer[0] + " " + answer[1]);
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
