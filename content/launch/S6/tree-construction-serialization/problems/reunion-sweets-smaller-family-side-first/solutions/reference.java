import java.io.*;
import java.util.*;

public class Main {
    // Return the person numbers in queue order.
    static int[] sweetQueue(int n, int[] left, int[] right) {
        int[] topDown = new int[n];
        topDown[0] = 1;
        int tail = 1;
        for (int i = 0; i < tail; i++) {
            int p = topDown[i];
            if (left[p] != 0) topDown[tail++] = left[p];
            if (right[p] != 0) topDown[tail++] = right[p];
        }
        int[] size = new int[n + 1], order = new int[n], stack = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int p = topDown[i];
            size[p] = 1 + size[left[p]] + size[right[p]];
        }
        int top = 0, count = 0;
        stack[top++] = 1;
        while (top > 0) {
            int p = stack[--top];
            order[count++] = p;  // viz: give
            int first = left[p], second = right[p];
            if (size[second] < size[first] || first == 0) {
                first = right[p];
                second = left[p];
            }
            if (second != 0) stack[top++] = second;
            if (first != 0) stack[top++] = first;
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int p = 1; p <= n; p++) {
            left[p] = in.nextInt();
            right[p] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : sweetQueue(n, left, right)) out.append(x).append(' ');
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
