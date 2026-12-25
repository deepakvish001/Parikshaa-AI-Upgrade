import java.io.*;
import java.util.*;

// Write the class Device here: its constructor takes (String name, boolean broken, List<String> log)

public class Main {
    static void operate(String[] names, int broken, boolean fail, List<String> log) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            int broken = in.nextInt();
            boolean fail = in.nextInt() == 1;
            String[] names = new String[k];
            for (int i = 0; i < k; i++) names[i] = in.next();
            List<String> log = new ArrayList<>();
            try {
                operate(names, broken, fail, log);
            } catch (IllegalStateException e) {
                log.add("error " + e.getMessage());
            }
            out.append(String.join(" ", log)).append('\n');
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
