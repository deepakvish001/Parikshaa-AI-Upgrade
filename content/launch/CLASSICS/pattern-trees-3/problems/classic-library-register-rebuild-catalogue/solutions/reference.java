import java.io.*;
import java.util.*;

public class Main {
    // pre is the register. Return the closing list, or an empty array when no search tree gives the register.
    static int[] rebuildShelf(int n, int[] pre) {
        int[] left = new int[n], right = new int[n], stack = new int[n];
        java.util.Arrays.fill(left, -1);
        java.util.Arrays.fill(right, -1);
        int top = 1;
        int low = 0;
        for (int i = 1; i < n; i++) {
            int code = pre[i];
            if (code < low) return new int[0];
            int parent = -1;
            while (top > 0 && pre[stack[top - 1]] < code) parent = stack[--top];
            if (parent < 0) {
                left[stack[top - 1]] = i;
            } else {
                right[parent] = i;
                low = pre[parent];
            }
            stack[top++] = i;  // viz: place
        }
        int[] closing = new int[n];
        int[] todo = new int[n + 1];
        int size = 1;
        int at = n;
        while (size > 0) {
            int i = todo[--size];
            closing[--at] = pre[i];
            if (left[i] >= 0) todo[size++] = left[i];
            if (right[i] >= 0) todo[size++] = right[i];
        }
        return closing;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pre = new int[n];
        for (int i = 0; i < n; i++) pre[i] = in.nextInt();
        int[] closing = rebuildShelf(n, pre);
        if (closing.length == 0) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < closing.length; i++) out.append(i > 0 ? " " : "").append(closing[i]);
            System.out.println(out);
        }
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
