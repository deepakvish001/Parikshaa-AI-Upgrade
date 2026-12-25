import java.io.*;
import java.util.*;

public class Main {

    static class BusDesk {
        // add your own fields

        BusDesk(int seatCount, int limit) {
            // TODO: your code here
        }

        String book(String name, int old) {
            // TODO: your code here
            return "";
        }

        String cancel(int i) {
            // TODO: your code here
            return "";
        }

        String status(int i) {
            // TODO: your code here
            return "";
        }

        String at(int k) {
            // TODO: your code here
            return "";
        }

        String report() {
            // TODO: your code here
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        BusDesk desk = new BusDesk(n, w);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("BOOK")) {
                String name = in.next();
                out.append(desk.book(name, in.nextInt()));
            } else if (command.equals("CANCEL")) {
                out.append(desk.cancel(in.nextInt()));
            } else if (command.equals("STATUS")) {
                out.append(desk.status(in.nextInt()));
            } else if (command.equals("AT")) {
                out.append(desk.at(in.nextInt()));
            } else {
                out.append(desk.report());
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
