import java.io.*;
import java.util.*;

// Write the class Monitor here.
class Monitor {
    Monitor(int w) {}
    long add(int t, int v) { return 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Monitor monitor = new Monitor(in.nextInt());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int t = in.nextInt();
            out.append(monitor.add(t, in.nextInt())).append('\n');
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
