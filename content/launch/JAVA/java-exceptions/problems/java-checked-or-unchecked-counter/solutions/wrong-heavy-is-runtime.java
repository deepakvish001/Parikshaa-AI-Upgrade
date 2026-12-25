import java.io.*;
import java.util.*;

class HeavyParcelException extends RuntimeException {
    HeavyParcelException(String message) {
        super(message);
    }
}

class BadWeightException extends IllegalArgumentException {
    BadWeightException(String message) {
        super(message);
    }
}

public class Main {
    static int bagTotal(int[] weights, int limit) throws HeavyParcelException {
        int total = 0;
        for (int w : weights) {
            if (w <= 0) throw new BadWeightException("bad weight " + w);
            if (w > limit) throw new HeavyParcelException("over by " + (w - limit));
            total += (w + 99) / 100 * 10;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int limit = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int[] weights = new int[in.nextInt()];
            for (int i = 0; i < weights.length; i++) weights[i] = in.nextInt();
            try {
                int total = bagTotal(weights, limit);
                out.append("total ").append(total).append('\n');
            } catch (Exception e) {
                out.append(e instanceof RuntimeException ? "unchecked " : "checked ");
                out.append(e.getClass().getSimpleName()).append(": ").append(e.getMessage()).append('\n');
            }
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
