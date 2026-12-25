import java.io.*;
import java.util.*;

// Write the class DeliveryException here: its constructor takes (String office, Throwable cause)

public class Main {
    static void deliver(String[] offices, String[] codes, int i) throws Exception {
        // TODO: your code here (declare throws DeliveryException)
    }
    static String report(Throwable e) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            String[] offices = new String[k];
            String[] codes = new String[k];
            for (int i = 0; i < k; i++) {
                offices[i] = in.next();
                codes[i] = in.next();
            }
            try {
                deliver(offices, codes, 0);
                out.append("sent\n");
            } catch (Exception e) {
                out.append(report(e)).append('\n');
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
