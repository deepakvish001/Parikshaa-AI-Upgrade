import java.io.*;
import java.util.*;

public class Main {
    static int[] strength;
    static long used = 0, limit = 0;

    static boolean ask(int i, int c) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return c >= strength[i - 1];
    }

    static int[] cheapestSafes(int m, int k) {
        int[] order = new int[m];
        for (int i = 0; i < m; i++) order[i] = i + 1;
        Random rng = new Random(771);
        for (int i = m - 1; i > 0; i--) {
            int j = rng.nextInt(i + 1);
            int t = order[i];
            order[i] = order[j];
            order[j] = t;
        }
        int[] value = new int[k + 1];
        int[] who = new int[k + 1];
        int size = 0;
        for (int i : order) {
            int cap = 1000000000;
            if (size == k) {
                cap = i < who[k - 1] ? value[k - 1] : value[k - 1] - 1;
                if (cap < 1 || !ask(i, cap)) continue;  // viz: test
            }
            int lo = 1, hi = cap;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (ask(i, mid)) hi = mid;
                else lo = mid + 1;
            }
            int at = Math.min(size, k);
            while (at > 0 && (value[at - 1] > lo || (value[at - 1] == lo && who[at - 1] > i))) {
                value[at] = value[at - 1];
                who[at] = who[at - 1];
                at--;
            }
            value[at] = lo;
            who[at] = i;
            size = Math.min(size + 1, k);  // viz: keep
        }
        return Arrays.copyOf(who, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        strength = new int[m];
        for (int i = 0; i < m; i++) strength[i] = in.nextInt();
        limit = m + 40000L;
        int[] answer = cheapestSafes(m, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < answer.length; i++) out.append(answer[i]).append(i + 1 == answer.length ? "" : " ");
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
