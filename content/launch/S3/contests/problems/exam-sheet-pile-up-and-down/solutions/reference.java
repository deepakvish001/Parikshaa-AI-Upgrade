import java.io.*;
import java.util.*;

public class Main {
    // pile[i] is the roll number of the sheet at place i from the top. Return {passes, looks}.
    static long[] sheetPasses(int[] pile) {
        int n = pile.length;
        int[] place = new int[n + 1];
        for (int i = 0; i < n; i++) place[pile[i]] = i + 1;
        long passes = 1;
        int step = 1, at = 0;
        for (int roll = 1; roll <= n; roll++) {
            if ((step > 0 && place[roll] < at) || (step < 0 && place[roll] > at)) {
                passes++;
                step = -step;
            }
            at = place[roll];  // viz: take
        }
        long last = step > 0 ? at : n + 1 - at;
        return new long[] {passes, (passes - 1) * n + last};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pile = new int[n];
        for (int i = 0; i < n; i++) pile[i] = in.nextInt();
        long[] answer = sheetPasses(pile);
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
