import java.io.*;
import java.util.*;

// Bug: it keeps the number in an int. For w = 6 or 8 the square x * x passes 2^31 - 1, wraps
// around in int arithmetic, and the machine goes down a different path.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt(), q = in.nextInt();
        int half = 1;
        for (int d = 0; d < w / 2; d++) half *= 10;
        int size = half * half;
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int x = in.nextInt();
            HashMap<Integer, Integer> first = new HashMap<>();
            int step = 0;
            while (!first.containsKey(x)) {
                first.put(x, step);
                x = x * x / half % size;
                step++;
            }
            out.append(step).append(' ').append(step - first.get(x)).append('\n');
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
}
