import java.io.*;
import java.util.*;

public class Main {
    // left[u], right[u] are the offices below u (0 = none). Return {office, depth}.
    static int[] lowestOffice(int n, int[] left, int[] right) {
        int[] order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int u = order[i];
            if (left[u] != 0) order[size++] = left[u];
            if (right[u] != 0) order[size++] = right[u];
        }
        int[] height = new int[n + 1];
        int[] chosen = new int[n + 1];
        for (int i = size - 1; i >= 0; i--) {
            int u = order[i], a = left[u], b = right[u];
            if (height[a] > height[b]) chosen[u] = chosen[a];
            else if (height[b] > height[a]) chosen[u] = chosen[b];
            else chosen[u] = u;
            height[u] = 1 + Math.max(height[a], height[b]);  // viz: up
        }
        return new int[] {chosen[1], height[1] - 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int[] answer = lowestOffice(n, left, right);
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
