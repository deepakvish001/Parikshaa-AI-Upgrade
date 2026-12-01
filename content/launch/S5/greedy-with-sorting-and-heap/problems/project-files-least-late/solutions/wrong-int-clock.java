import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right order, but the clock is an int. On big tests it passes 2147483647,
    // the clock wraps to a negative number, and the late files look early.
    static long leastLateness(int[] hours, int[] due) {
        int n = hours.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(due[x], due[y]));
        int clock = 0;
        int worst = 0;
        for (int i : order) {
            clock += hours[i];
            worst = Math.max(worst, clock - due[i]);
        }
        return worst;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] hours = new int[n], due = new int[n];
            for (int i = 0; i < n; i++) {
                hours[i] = in.nextInt();
                due[i] = in.nextInt();
            }
            out.append(leastLateness(hours, due)).append('\n');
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
