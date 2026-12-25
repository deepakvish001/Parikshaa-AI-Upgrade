import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest permutation of 1..n that fits the marks.
    static int[] smallestOrder(int n, String marks) {
        int[] out = new int[n];
        int[] hold = new int[n];
        int top = 0, size = 0;
        for (int i = 1; i <= n; i++) {
            hold[top++] = i;  // viz: push
            if (i == n || marks.charAt(i - 1) == 'R') {
                while (top > 0) out[size++] = hold[--top];
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String marks = n > 1 ? in.next() : "";
        int[] out = smallestOrder(n, marks);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < out.length; i++) {
            if (i > 0) text.append(' ');
            text.append(out[i]);
        }
        System.out.println(text);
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
