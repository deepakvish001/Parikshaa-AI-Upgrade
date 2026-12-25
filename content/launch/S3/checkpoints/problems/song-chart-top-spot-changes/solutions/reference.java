import java.io.*;
import java.util.*;

public class Main {
    // Return {number of changes of the top spot, final top song}.
    static int[] topChanges(int n, int[] song) {
        HashMap<Integer, Integer> plays = new HashMap<>();
        int top = song[0];
        int changes = 0;
        for (int i = 0; i < n; i++) {
            int s = song[i];
            plays.merge(s, 1, Integer::sum);
            if (plays.get(s) > plays.get(top).intValue()) {  // viz: play
                top = s;
                changes++;
            }
        }
        return new int[] {changes, top};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] song = new int[n];
        for (int i = 0; i < n; i++) song[i] = in.nextInt();
        int[] answer = topChanges(n, song);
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
