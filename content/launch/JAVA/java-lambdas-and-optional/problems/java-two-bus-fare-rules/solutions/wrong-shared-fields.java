import java.io.*;
import java.util.*;
import java.util.function.*;

public class Main {
    static int savedBase, savedPer;

    static Function<Integer, Integer> fareRule(int base, int perKm) {
        savedBase = base;
        savedPer = perKm;
        return km -> savedBase + savedPer * km;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Function<Integer, Integer> first = fareRule(in.nextInt(), in.nextInt());
        Function<Integer, Integer> second = fareRule(in.nextInt(), in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int bus = in.nextInt();
            int km = in.nextInt();
            out.append((bus == 1 ? first : second).apply(km)).append('\n');
        }
        System.out.print(out);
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
