import java.io.*;
import java.util.*;

public class Main {
    // Return {moves of the lamp, longest run of calls from one counter}.
    static int[] lampReport(int[] dosa, int[] paratha) {
        int n = dosa.length, m = paratha.length;
        int i = 0, j = 0, moves = 0, run = 0, longest = 0, last = 0, token = 0;
        for (int call = 0; call < n + m; call++) {
            int counter;
            if (j == m || (i < n && dosa[i] < paratha[j])) {
                counter = 1;
                token = dosa[i++];
            } else {
                counter = 2;
                token = paratha[j++];
            }
            if (counter == last) {
                run++;
            } else {
                moves += last != 0 ? 1 : 0;
                run = 1;
            }
            longest = Math.max(longest, run);
            last = counter;  // viz: call
        }
        return new int[] {moves, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] dosa = new int[n];
        int[] paratha = new int[m];
        for (int i = 0; i < n; i++) dosa[i] = in.nextInt();
        for (int i = 0; i < m; i++) paratha[i] = in.nextInt();
        int[] answer = lampReport(dosa, paratha);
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
