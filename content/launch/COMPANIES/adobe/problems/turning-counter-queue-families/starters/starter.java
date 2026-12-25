import java.io.*;
import java.util.*;

public class Main {
    static class TicketLine {
        // your own fields

        long join(String name, long k) {
            return 0;
        }

        String serve(long k) {
            return "";
        }

        long quit(long k) {
            return 0;
        }

        String turn() {
            return "";
        }

        String front() {
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TicketLine line = new TicketLine();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("JOIN")) {
                String name = in.next();
                out.append(line.join(name, in.nextLong()));
            } else if (cmd.equals("SERVE")) {
                String last = line.serve(in.nextLong());
                out.append(last.isEmpty() ? "NOT ENOUGH" : last);
            } else if (cmd.equals("QUIT")) {
                long left = line.quit(in.nextLong());
                out.append(left < 0 ? "NOT ENOUGH" : String.valueOf(left));
            } else if (cmd.equals("TURN")) {
                out.append(line.turn());
            } else {
                out.append(line.front());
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
