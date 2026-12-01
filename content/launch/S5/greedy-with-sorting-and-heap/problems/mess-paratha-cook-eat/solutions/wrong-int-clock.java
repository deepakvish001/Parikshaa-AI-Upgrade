import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right order, but the clock is an int. Three plates of 10^9 minutes
    // already pass 2147483647, the clock wraps to a negative number, and the answer is wrong.
    static long finishTime(int[] cook, int[] eat) {
        int n = cook.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(eat[y], eat[x]));
        int clock = 0;
        int best = 0;
        for (int i : order) {
            clock += cook[i];
            best = Math.max(best, clock + eat[i]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] cook = new int[n], eat = new int[n];
            for (int i = 0; i < n; i++) {
                cook[i] = in.nextInt();
                eat[i] = in.nextInt();
            }
            out.append(finishTime(cook, eat)).append('\n');
        }
        System.out.print(out);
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
