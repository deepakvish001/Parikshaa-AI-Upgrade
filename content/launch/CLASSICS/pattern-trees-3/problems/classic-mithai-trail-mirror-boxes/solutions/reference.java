import java.io.*;
import java.util.*;

public class Main {
    // digit is indexed 1..n; up[i] is the box before box i, for i = 2..n. Return the count.
    static int mirrorTrails(int n, int[] digit, int[] up) {
        int[] first = new int[n + 1];
        int[] after = new int[n + 1];
        for (int box = 2; box <= n; box++) {
            after[box] = first[up[box]];
            first[up[box]] = box;
        }
        int total = 0;
        int[] todo = new int[n + 1];
        int[] mask = new int[n + 1];
        int top = 0;
        todo[top++] = 1;
        while (top > 0) {
            int box = todo[--top];
            mask[box] ^= 1 << digit[box];  // viz: visit
            if (first[box] == 0 && (mask[box] & (mask[box] - 1)) == 0) {
                total++;  // viz: mirror
            }
            for (int child = first[box]; child != 0; child = after[child]) {
                mask[child] = mask[box];
                todo[top++] = child;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] digit = new int[n + 1];
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) digit[i] = in.nextInt();
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        System.out.println(mirrorTrails(n, digit, up));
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
