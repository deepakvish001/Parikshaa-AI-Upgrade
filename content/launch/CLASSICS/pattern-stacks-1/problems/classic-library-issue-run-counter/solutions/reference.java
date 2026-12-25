import java.io.*;
import java.util.*;

public class Main {
    static class Desk {
        private final ArrayDeque<int[]> days = new ArrayDeque<>();  // {books, run}

        // Return the run of the day that has just arrived.
        int addDay(int books) {
            int run = 1;
            while (!days.isEmpty() && days.peek()[0] <= books) {
                run += days.pop()[1];  // viz: pop
            }
            days.push(new int[] {books, run});  // viz: push
            return run;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Desk desk = new Desk();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(desk.addDay(in.nextInt()));
        }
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
