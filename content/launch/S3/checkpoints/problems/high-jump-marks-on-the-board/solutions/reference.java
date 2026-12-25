import java.io.*;
import java.util.*;

public class Main {
    // Return {number of marks written, last mark}.
    static long[] boardMarks(int n, long d, long[] jumps) {
        long count = 1, mark = jumps[0];
        for (int i = 1; i < n; i++) {
            if (jumps[i] - mark >= d) {  // viz: jump
                mark = jumps[i];
                count++;
            }
        }
        return new long[] {count, mark};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] jumps = new long[n];
        for (int i = 0; i < n; i++) jumps[i] = in.nextLong();
        long[] answer = boardMarks(n, d, jumps);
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
