import java.io.*;
import java.util.*;

public class Main {
    static ArrayDeque<Long> groups = new ArrayDeque<>();  // group sizes in line order, the first group at the front

    static long boardBus(long c) {
        // Groups board from the front while the whole front group fits; the first group that does not fit stops it.
        long seats = c;
        // Mistake: the count of students on one bus is an int, and three big groups pass 2147483647.
        int boarded = 0;
        while (!groups.isEmpty() && groups.peekFirst() <= seats) {
            long g = groups.pollFirst();
            seats -= g;
            boarded += (int) g;
        }
        return boarded;
    }

    static int groupsLeft() { return groups.size(); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        for (int i = 0; i < n; i++) groups.addLast(in.nextLong());
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < m; j++) out.append(boardBus(in.nextLong())).append('\n');
        out.append(groupsLeft()).append('\n');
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
