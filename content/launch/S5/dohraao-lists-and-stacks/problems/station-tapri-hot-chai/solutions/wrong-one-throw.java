import java.io.*;
import java.util.*;

public class Main {
    // Uses "if" instead of "while" at the front: it throws away at most ONE cold glass per
    // customer, so when two or more glasses went cold, it sells a cold glass.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long h = in.nextLong();
        long[] glasses = new long[n];
        int head = 0, tail = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String kind = in.next();
            long t = in.nextLong();
            if (kind.equals("G")) {
                glasses[tail++] = t;
            } else {
                if (head < tail && t - glasses[head] > h) head++;
                if (head == tail) out.append(-1).append('\n');
                else out.append(glasses[head++]).append('\n');
            }
        }
        System.out.print(out);
    }
}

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
