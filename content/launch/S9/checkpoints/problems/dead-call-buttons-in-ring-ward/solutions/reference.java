import java.io.*;
import java.util.*;

public class Main {
    static int n, low, s, length;
    static long limit, used;

    static boolean ask(int bed) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return (((long) bed - s) % n + n) % n < length;
    }

    // low is the number L. ask(i) is true if the button of bed i is dead. Return {first, last}.
    static int[] findDead(int n, int low) {
        int count = (int) (((long) n + low - 1) / low);
        int[] spots = new int[count];
        boolean[] seen = new boolean[count];
        for (int j = 0; j < count; j++) {
            spots[j] = (int) (1 + (long) j * low);
            seen[j] = ask(spots[j]);  // viz: probe
        }
        int first = 0, last = 0;
        for (int j = 0; j < count; j++) {
            int p = (j + count - 1) % count;
            if (seen[j] == seen[p]) continue;
            long before = spots[p];
            int lo = 0, hi = (int) (((spots[j] - before) % n + n) % n);
            while (hi - lo > 1) {
                int mid = lo + (hi - lo) / 2;
                boolean dead = ask((int) ((before - 1 + mid) % n + 1));
                if (dead == seen[p]) lo = mid;
                else hi = mid;
            }
            if (seen[j]) first = (int) ((before - 1 + hi) % n + 1);
            else last = (int) ((before - 1 + lo) % n + 1);
        }
        return new int[] {first, last};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        low = in.nextInt();
        s = in.nextInt();
        length = in.nextInt();
        int bits = 0;
        while ((1L << bits) < low) bits++;
        limit = ((long) n + low - 1) / low + 2 * bits;
        int[] answer = findDead(n, low);
        System.out.println(answer[0] + " " + answer[1]);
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
