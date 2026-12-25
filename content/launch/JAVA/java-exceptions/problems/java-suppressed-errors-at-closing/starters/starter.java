import java.io.*;
import java.util.*;

// Write the class Gate here: its constructor takes (int number, boolean jams, int[] closed)

public class Main {
    static void run(boolean[] jams, boolean trainFails, int[] closed) throws Exception {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            boolean trainFails = in.nextInt() == 1;
            boolean[] jams = new boolean[k];
            for (int i = 0; i < k; i++) jams[i] = in.nextInt() == 1;
            int[] closed = new int[1];
            String result = "ok";
            try {
                run(jams, trainFails, closed);
            } catch (Exception e) {
                StringBuilder sb = new StringBuilder(e.getMessage());
                for (Throwable s : e.getSuppressed()) sb.append(", ").append(s.getMessage());
                result = sb.toString();
            }
            out.append("closed ").append(closed[0]).append(": ").append(result).append('\n');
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
