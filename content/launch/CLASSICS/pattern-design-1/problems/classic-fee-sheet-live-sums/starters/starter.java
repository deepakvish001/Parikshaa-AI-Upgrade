import java.io.*;
import java.util.*;

public class Main {
    static class Sheet {
        // TODO: your data here

        void setValue(String cell, long v) {
            // TODO: your code here
        }

        void setSum(String cell, String[] refs) {
            // TODO: your code here
        }

        long get(String cell) {
            // TODO: your code here
            return 0;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the commands, call the sheet, print every get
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
