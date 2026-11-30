import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the queue logic is right, but every time is an int. Arrivals and s fit
    // (they are at most 10^9), yet the finish times add up past 2^31 - 1 and wrap.
    static int[] finishTimes(int[] arrive, int s) {
        int n = arrive.length;
        int[] finish = new int[n];
        int free = 0;
        for (int i = 0; i < n; i++) {
            int start = Math.max(arrive[i], free);
            finish[i] = start + s;
            free = finish[i];
        }
        return finish;
    }

    static int longestWait(int[] arrive, int[] finish, int s) {
        int best = 0;
        for (int i = 0; i < arrive.length; i++) {
            int wait = finish[i] - arrive[i] - s;
            if (wait > best) best = wait;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int s = in.nextInt();
        int[] arrive = new int[n];
        for (int i = 0; i < n; i++) arrive[i] = in.nextInt();
        int[] finish = finishTimes(arrive, s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(finish[i]);
        }
        out.append('\n').append(longestWait(arrive, finish, s)).append('\n');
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
