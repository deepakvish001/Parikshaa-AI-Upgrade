import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt(), q = in.nextInt();
        long half = 1;
        for (int d = 0; d < w / 2; d++) half *= 10;   // dropping the last w / 2 digits is / half
        long size = half * half;                      // keeping the last w digits of the rest is % size
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            HashMap<Long, Integer> first = new HashMap<>();   // number -> step at which it was first shown
            int step = 0;
            while (!first.containsKey(x)) {
                first.put(x, step);   // viz: show
                x = x * x / half % size;              // x * x < 10^16 fits in long
                step++;
            }
            int loop = step - first.get(x);
            out.append(step).append(' ').append(loop).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
