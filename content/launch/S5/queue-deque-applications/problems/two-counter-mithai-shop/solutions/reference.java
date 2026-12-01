import java.io.*;
import java.util.*;

public class Main {
    // qa and qb hold the finish times of the people at counters A and B, first in line at the front.
    static ArrayDeque<Long> qa = new ArrayDeque<>();
    static ArrayDeque<Long> qb = new ArrayDeque<>();

    static int pickCounter(long a) {
        // Everyone whose packing ends at time a or earlier has left before the new customer looks.
        for (int side = 0; side < 2; side++) {
            ArrayDeque<Long> q = (side == 0 ? qa : qb);
            while (!q.isEmpty() && q.peekFirst() <= a) {
                q.pollFirst();  // viz: leave
            }
        }
        // Fewer people wins; a tie goes to counter A.
        return qa.size() <= qb.size() ? 0 : 1;
    }

    static long joinCounter(int c, long a, long s) {
        ArrayDeque<Long> q = (c == 0 ? qa : qb);
        // Packing starts when the customer arrives or when the last person there is done, whichever is later.
        long start = q.isEmpty() ? a : Math.max(a, q.peekLast());
        long finish = start + s;
        q.addLast(finish);  // viz: join
        return finish;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            long a = in.nextLong(), s = in.nextLong();
            int c = pickCounter(a);
            long finish = joinCounter(c, a, s);
            out.append(c == 0 ? 'A' : 'B').append(' ').append(finish).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
