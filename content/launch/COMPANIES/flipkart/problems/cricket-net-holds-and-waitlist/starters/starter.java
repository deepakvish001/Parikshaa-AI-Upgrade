import java.io.*;
import java.util.*;

public class Main {
    static class Academy {
        // TODO: your state here

        Academy(int c, long h) {
            // TODO
        }

        String book(long t, int x, int pr) {
            return "";
        }

        String pay(long t, int x) {
            return "";
        }

        String cancel(long t, int x) {
            return "";
        }

        String status(long t, int x) {
            return "";
        }

        String report(long t) {
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt();
        long h = in.nextLong();
        int q = in.nextInt();
        Academy academy = new Academy(c, h);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next(), reply;
            long t = in.nextLong();
            if (cmd.equals("BOOK")) reply = academy.book(t, in.nextInt(), in.nextInt());
            else if (cmd.equals("PAY")) reply = academy.pay(t, in.nextInt());
            else if (cmd.equals("CANCEL")) reply = academy.cancel(t, in.nextInt());
            else if (cmd.equals("STATUS")) reply = academy.status(t, in.nextInt());
            else reply = academy.report(t);
            out.append(reply).append('\n');  // viz: run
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
