import java.io.*;
import java.util.*;

public class Main {
    static int[] marked;
    static long used = 0, limit = 0;

    static boolean ask(int l, int r) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int at = Arrays.binarySearch(marked, l);
        if (at < 0) at = -at - 1;
        return at < marked.length && marked[at] <= r;
    }

    static int[] findMarked(int n, int k) {
        long size = 1;
        while (k * size * 2 <= n) size *= 2;
        int[] found = new int[k];
        int count = 0;
        long start = 1;
        while (count < k) {
            int lo = (int) start, hi = (int) Math.min(n, start + size - 1);
            if (!ask(lo, hi)) {  // viz: block
                start = hi + 1L;
                continue;
            }
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (ask(lo, mid)) hi = mid;  // viz: half
                else lo = mid + 1;
            }
            found[count++] = lo;
            start = lo + 1L;
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        marked = new int[k];
        for (int i = 0; i < k; i++) marked[i] = in.nextInt();
        int level = 31 - Integer.numberOfLeadingZeros(n / k);
        limit = (long) k * (level + 3);
        int[] answer = findMarked(n, k);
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
