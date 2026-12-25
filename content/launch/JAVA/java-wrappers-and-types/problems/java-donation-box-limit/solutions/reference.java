import java.io.*;
import java.util.*;

public class Main {
    static boolean add(int[] box, int c, int v) {
        try {
            box[0] = Math.addExact(box[0], Math.multiplyExact(c, v));
            return true;
        } catch (ArithmeticException e) {
            return false;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] box = {in.nextInt()};
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int c = in.nextInt();
            int v = in.nextInt();
            out.append(add(box, c, v) ? "OK " : "NO ").append(box[0]).append('\n');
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
