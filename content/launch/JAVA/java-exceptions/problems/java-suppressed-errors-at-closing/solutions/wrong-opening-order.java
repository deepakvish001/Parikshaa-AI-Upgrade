import java.io.*;
import java.util.*;

class Gate implements AutoCloseable {
    private final int number;
    private final boolean jams;
    private final int[] closed;

    Gate(int number, boolean jams, int[] closed) {
        this.number = number;
        this.jams = jams;
        this.closed = closed;
    }

    @Override
    public void close() throws Exception {
        closed[0]++;
        if (jams) throw new Exception("gate " + number);
    }
}

public class Main {
    static void run(boolean[] jams, boolean trainFails, int[] closed) throws Exception {
        Exception main = trainFails ? new Exception("train") : null;
        for (int i = 0; i < jams.length; i++) {
            try {
                new Gate(i + 1, jams[i], closed).close();
            } catch (Exception e) {
                if (main == null) main = e;
                else main.addSuppressed(e);
            }
        }
        if (main != null) throw main;
    }

    static void open(int i, boolean[] jams, boolean trainFails, int[] closed) throws Exception {
        if (i == jams.length) {
            if (trainFails) throw new Exception("train");
            return;
        }
        try (Gate g = new Gate(i + 1, jams[i], closed)) {
            open(i + 1, jams, trainFails, closed);
        }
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
