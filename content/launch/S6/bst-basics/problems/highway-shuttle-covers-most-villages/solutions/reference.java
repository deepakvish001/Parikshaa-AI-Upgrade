import java.io.*;
import java.util.*;

public class Main {
    // Return {count, first milestone}.
    static int[] bestRun(int n, int[] val, int[] left, int[] right, int d) {
        int[] a = new int[n], stack = new int[n];
        int top = 0, node = 1, size = 0;
        while (top > 0 || node != 0) {
            while (node != 0) {
                stack[top++] = node;
                node = left[node];
            }
            node = stack[--top];
            a[size++] = val[node];
            node = right[node];
        }
        int best = 0, first = 0, start = 0;
        for (int end = 0; end < n; end++) {
            while (a[end] - a[start] > d) start++;
            if (end - start + 1 > best) {  // viz: slide
                best = end - start + 1;
                first = a[start];
            }
        }
        return new int[] {best, first};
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
        int d = in.nextInt();
        int[] answer = bestRun(n, val, left, right, d);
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
