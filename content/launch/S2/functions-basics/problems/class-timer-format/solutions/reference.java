import java.io.*;
import java.util.*;

public class Main {
    static PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));

    // A void function: it prints one line and returns nothing.
    static void printTime(int m) {
        int hours = m / 60;    // viz: hours
        int minutes = m % 60;  // viz: minutes
        if (minutes < 10) {
            out.print(hours + ":0" + minutes + "\n");  // viz: print-pad
        } else {
            out.print(hours + ":" + minutes + "\n");   // viz: print
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int m = in.nextInt();
            printTime(m);
        }
        out.flush();
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
