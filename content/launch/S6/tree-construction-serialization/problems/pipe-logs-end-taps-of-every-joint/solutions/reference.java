import java.io.*;
import java.util.*;

public class Main {
    // Return {first, last}: first[v-1] and last[v-1] belong to joint v.
    static int[][] jointEnds(int[] walking, int[] repair) {
        int n = walking.length;
        int[] left = new int[n + 1], right = new int[n + 1], stack = new int[n];
        int top = 0, done = n - 1;
        stack[top++] = repair[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            int joint = repair[i], last = 0;
            while (top > 0 && stack[top - 1] == walking[done]) {
                last = stack[--top];
                done--;
            }
            if (last != 0) left[last] = joint;
            else right[stack[top - 1]] = joint;
            stack[top++] = joint;
        }
        int[] low = new int[n + 1], high = new int[n + 1];
        for (int v : repair) {
            low[v] = left[v] != 0 ? low[left[v]] : v;
            high[v] = right[v] != 0 ? high[right[v]] : v;  // viz: ends
        }
        int[][] answer = new int[2][n];
        for (int i = 0; i < n; i++) {
            answer[0][i] = low[i + 1];
            answer[1][i] = high[i + 1];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] walking = new int[n];
        int[] repair = new int[n];
        for (int i = 0; i < n; i++) walking[i] = in.nextInt();
        for (int i = 0; i < n; i++) repair[i] = in.nextInt();
        int[][] answer = jointEnds(walking, repair);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[0][i]).append(' ').append(answer[1][i]).append('\n');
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
