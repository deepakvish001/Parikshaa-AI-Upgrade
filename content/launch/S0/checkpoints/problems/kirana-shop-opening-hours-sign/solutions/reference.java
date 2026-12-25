import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int open_at = in.nextInt();   // the opening hour is already read
        int close_at = in.nextInt();   // the closing hour is already read  // viz: read

        System.out.println("Open: " + open_at + ":00 to " + close_at + ":00");  // viz: times
        int hours = close_at - open_at;  // viz: hours
        System.out.println("Hours: " + hours);  // viz: show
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
