import java.io.*;
import java.util.*;

public class Main {
    static class DutyList {
        // TODO: add your fields

        DutyList(String names, int k) {
            // TODO: your code here
        }

        boolean hasNext() {
            // TODO: your code here
            return false;
        }

        String next() {
            // TODO: your code here
            return "-";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
