import java.io.*;
import java.util.*;

public class Main {
    // val, after, side use entries 1..n. Return the work codes in order.
    static int[] flattenDiary(int n, int[] val, int[] after, int[] side) {
        int[] answer = new int[n];
        int[] waiting = new int[n];
        int top = 0, filled = 0, node = 1;
        while (node != 0) {
            answer[filled++] = val[node];  // viz: visit
            if (side[node] != 0) {
                if (after[node] != 0) waiting[top++] = after[node];
                node = side[node];
            } else if (after[node] != 0) {
                node = after[node];
            } else {
                node = top > 0 ? waiting[--top] : 0;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], after = new int[n + 1], side = new int[n + 1];
        for (int i = 1; i <= n; i++) val[i] = in.nextInt();
        for (int i = 1; i <= n; i++) after[i] = in.nextInt();
        for (int i = 1; i <= n; i++) side[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int code : flattenDiary(n, val, after, side)) out.append(code).append(' ');
        System.out.println(out.toString().trim());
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
