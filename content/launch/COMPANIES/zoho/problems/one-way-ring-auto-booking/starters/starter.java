import java.io.*;
import java.util.*;

public class Main {
    static class AutoStand {
        // add your own fields

        AutoStand(int size, int wait, int[] stops) {
            // TODO: your code here
        }

        String book(long t, int start, int end) {
            // TODO: your code here
            return "";
        }

        String where(long t, int a) {
            // TODO: your code here
            return "";
        }

        String earn(int a) {
            // TODO: your code here
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int s = in.nextInt(), k = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        int[] stops = new int[k];
        for (int i = 0; i < k; i++) stops[i] = in.nextInt();
        AutoStand app = new AutoStand(s, w, stops);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("BOOK")) {
                long t = in.nextLong();
                int start = in.nextInt(), end = in.nextInt();
                out.append(app.book(t, start, end));
            } else if (command.equals("WHERE")) {
                long t = in.nextLong();
                out.append(app.where(t, in.nextInt()));
            } else {
                out.append(app.earn(in.nextInt()));
            }
            out.append('\n');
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
