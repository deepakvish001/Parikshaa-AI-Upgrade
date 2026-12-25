import java.io.*;
import java.util.*;

public class Main {
    static long[] boothTimes(long d, int k, int m, long r, long[] a, int[] s, long[] w) {
        int n = a.length;
        long[] out = new long[n];
        Arrays.fill(out, -1);
        ArrayDeque<Integer> rest = new ArrayDeque<>(), old = new ArrayDeque<>();
        long now = 0;
        int run = 0, cast = 0, nxt = 0;
        while (true) {
            while (nxt < n && a[nxt] <= now) {
                (s[nxt] == 1 ? old : rest).add(nxt);
                nxt++;
            }
            while (!rest.isEmpty() && a[rest.peek()] + w[rest.peek()] < now) rest.poll();
            while (!old.isEmpty() && a[old.peek()] + w[old.peek()] < now) old.poll();
            if (old.isEmpty() && rest.isEmpty()) {
                if (nxt == n) return out;
                now = a[nxt];
                continue;
            }
            int who;
            if (!old.isEmpty() && (rest.isEmpty() || run < k)) {
                who = old.poll();
                run++;
            } else {
                who = rest.poll();
                run = 0;
            }
            cast++;
            now += d;
            out[who] = now;  // viz: vote
            if (cast % m == 0) now += r;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        int k = in.nextInt(), m = in.nextInt();
        long r = in.nextLong();
        long[] a = new long[n], w = new long[n];
        int[] s = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            s[i] = in.nextInt();
            w[i] = in.nextLong();
        }
        StringBuilder text = new StringBuilder();
        for (long t : boothTimes(d, k, m, r, a, s, w)) text.append(t).append(' ');
        System.out.println(text.toString().trim());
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
