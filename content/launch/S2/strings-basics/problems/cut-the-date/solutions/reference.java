import java.io.*;
import java.util.*;

public class Main {
    // s is DD-MM-YYYY: day at indexes 0-1, month at 3-4, year at 6-9.
    // substring(start, end): the second number is the END index, and it is not included.
    static String reformatDate(String s) {
        String day = s.substring(0, 2);
        String month = s.substring(3, 5);
        String year = s.substring(6, 10);  // viz: cut
        return year + "/" + month + "/" + day;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            String answer = reformatDate(s);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
