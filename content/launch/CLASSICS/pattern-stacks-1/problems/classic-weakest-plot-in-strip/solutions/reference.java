import java.io.*;
import java.util.*;

public class Main {
    // moisture[i] is the moisture of plot i. Return the best score for width 1, 2, ..., n.
    static int[] bestStrips(int[] moisture) {
        int n = moisture.length;
        int[] best = new int[n + 1];
        int[] stack = new int[n];
        int top = 0;
        for (int i = 0; i <= n; i++) {
            int now = i < n ? moisture[i] : 0;
            while (top > 0 && moisture[stack[top - 1]] >= now) {
                int plot = stack[--top];
                int left = top == 0 ? -1 : stack[top - 1];
                int width = i - left - 1;
                best[width] = Math.max(best[width], moisture[plot]);  // viz: pop
            }
            if (i < n) {
                stack[top++] = i;  // viz: push
            }
        }
        for (int width = n - 1; width >= 1; width--) best[width] = Math.max(best[width], best[width + 1]);
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) answer[i] = best[i + 1];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] moisture = new int[n];
        for (int i = 0; i < n; i++) moisture[i] = in.nextInt();
        int[] answer = bestStrips(moisture);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(answer[i]);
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
