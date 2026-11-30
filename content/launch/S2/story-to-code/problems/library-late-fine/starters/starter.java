import java.io.*;
import java.util.*;

public class Main {
    // Return the fine of one return: d days late, a book that costs p.
    static long fineOf(long d, long p) {
        // TODO: your code here
        return 0;
    }

    // Return a new array: box i holds the fine of return i. Tip: call fineOf.
    static long[] lateFines(long[] days, long[] price) {
        int q = days.length;
        long[] fines = new long[q];
        // TODO: your code here
        return fines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[] days = new long[q], price = new long[q];
        for (int i = 0; i < q; i++) {
            days[i] = in.nextLong();
            price[i] = in.nextLong();
        }
        long[] fines = lateFines(days, price);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            if (i > 0) out.append(' ');
            out.append(fines[i]);
        }
        System.out.println(out);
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
