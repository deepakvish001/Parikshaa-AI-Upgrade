import java.io.*;
import java.util.*;

public class Main {
    // Return the codes in closing order.
    static int[] closingOrder(int[] opening, int[] track) {
        int n = opening.length;
        int[] left = new int[n + 1], right = new int[n + 1], stack = new int[n];
        int top = 0, done = 0;
        stack[top++] = opening[0];
        for (int i = 1; i < n; i++) {
            int code = opening[i], last = 0;
            while (top > 0 && stack[top - 1] == track[done]) {
                last = stack[--top];
                done++;
            }
            if (last != 0) right[last] = code;
            else left[stack[top - 1]] = code;
            stack[top++] = code;  // viz: add
        }
        int[] order = new int[n];
        int[] todo = new int[n + 1];
        int size = 0, write = n;
        todo[size++] = opening[0];
        while (size > 0) {
            int at = todo[--size];
            order[--write] = at;
            if (left[at] != 0) todo[size++] = left[at];
            if (right[at] != 0) todo[size++] = right[at];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] opening = new int[n];
        int[] track = new int[n];
        for (int i = 0; i < n; i++) opening[i] = in.nextInt();
        for (int i = 0; i < n; i++) track[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : closingOrder(opening, track)) out.append(x).append(' ');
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
