import java.io.*;
import java.util.*;

// Write the class WaitingRoom here.
class WaitingRoom {
    void arrive(String name, int danger, Integer checked) {}
    String call() { return null; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        WaitingRoom room = new WaitingRoom();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("arrive")) {
                String name = in.next();
                int danger = in.nextInt();
                String when = in.next();
                room.arrive(name, danger, when.equals("-") ? null : Integer.valueOf(when));
            } else {
                String got = room.call();
                out.append(got == null ? "none" : got).append('\n');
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
