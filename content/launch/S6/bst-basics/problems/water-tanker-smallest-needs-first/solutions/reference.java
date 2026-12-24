import java.io.*;
import java.util.*;

public class Main {
    // Return {served, left over}.
    static long[] homesServed(int n, int[] val, int[] left, int[] right, long w) {
        int[] stack = new int[n];
        int top = 0, node = 1, served = 0;
        while (top > 0 || node != 0) {
            while (node != 0) {
                stack[top++] = node;
                node = left[node];
            }
            node = stack[--top];
            if (val[node] > w) {  // viz: home
                break;
            }
            w -= val[node];
            served++;
            node = right[node];
        }
        return new long[] {served, w};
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
        long w = in.nextLong();
        long[] answer = homesServed(n, val, left, right, w);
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
