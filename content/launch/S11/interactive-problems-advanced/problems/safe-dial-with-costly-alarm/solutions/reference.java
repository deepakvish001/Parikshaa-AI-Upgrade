import java.io.*;
import java.util.*;

public class Main {
    static long codeX = 0;
    static int costTrue = 0, costFalse = 0, spent = 0, limit = 0;

    static boolean ask(long y) {
        boolean answer = codeX <= y;
        spent += answer ? costTrue : costFalse;
        if (spent > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return answer;
    }

    static long findCode(long n, int a, int b, int budget) {
        long[] room = new long[budget + 1];
        Arrays.fill(room, 1L);
        for (int c = Math.max(a, b); c <= budget; c++) room[c] = Math.min(n, room[c - a] + room[c - b]);
        long lo = 1, hi = n;
        int left = budget;
        while (lo < hi) {
            long take = room[left - a];
            long mid = Math.min(hi - 1, lo + take - 1);  // viz: split
            if (ask(mid)) {
                hi = mid;
                left -= a;
            } else {
                lo = mid + 1;
                left -= b;
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            costTrue = in.nextInt();
            costFalse = in.nextInt();
            limit = in.nextInt();
            codeX = in.nextLong();
            spent = 0;
            out.append(findCode(n, costTrue, costFalse, limit)).append('\n');
        }
        System.out.print(out);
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
