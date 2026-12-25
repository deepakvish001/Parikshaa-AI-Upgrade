import java.io.*;
import java.util.*;

public class Main {
    // Return {count, smallest node}.
    static int[] suspects(int n, int[] val, int[] left, int[] right) {
        int[] order = new int[n], stack = new int[n], a = new int[n + 2];
        int top = 0, node = 1, size = 0;
        while (top > 0 || node != 0) {
            while (node != 0) {
                stack[top++] = node;
                node = left[node];
            }
            node = stack[--top];
            order[size++] = node;
            node = right[node];
        }
        for (int i = 0; i < n; i++) a[i + 1] = val[order[i]];
        a[n + 1] = 1000000001;
        int total = 0;
        for (int i = 1; i < n; i++) if (a[i] >= a[i + 1]) total++;
        if (total == 0) return new int[] {0, 0};
        int count = 0, best = n + 1;
        for (int p = 1; p <= n; p++) {
            int near = (p > 1 && a[p - 1] >= a[p] ? 1 : 0) + (p < n && a[p] >= a[p + 1] ? 1 : 0);
            if (near == total && a[p + 1] - a[p - 1] >= 2) {  // viz: test
                count++;
                best = Math.min(best, order[p - 1]);
            }
        }
        if (count == 0) return new int[] {-1, -1};
        return new int[] {count, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int[] answer = suspects(n, val, left, right);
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
